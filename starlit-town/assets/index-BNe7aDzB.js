(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Eo=["露米","墨墨","阿蓝"],Ru=["迟到的邮船","会唱歌的树屋","逆风的纸船","雾里的回信","两盏船灯"],Mc=["接通码头的引航灯","唤醒树屋的回声铃","让风车带动信号旗","修好听星台的发报灯","点亮七盏航道灯"],Zh=["海燕号失联了。海雾把灯号切成两截，树屋和风车各接到一半。","墨墨画下了前两拍。小黄鸟先短促地啾了一声，又拖出一声长音。","阿蓝读出了后两拍。红旗先升，黄旗随后。红为长，黄为短。","回信送到了！海燕号正在拖着一艘失去桅杆的渔船，两船需要更宽的航道。","七盏航道灯亮起，两条船一起靠岸。"],Cu=[["一窗一盏灯","露米把星灯放上窗台。面包店、裁缝铺，一扇接一扇窗亮成了弯弯的海岸线。「那么多盏灯，」妈妈笑着说，「我一眼就认出你那颗歪星星。」"],["小鸟的邮路","小黄鸟把航图送上了甲板。船长下船时，把盖了邮戳的航图还给墨墨。「请收好，邮差小姐。你今晚送到了两条船。」"],["纸船的港湾","阿蓝把一百只纸灯船放进潮水。爷爷沿着小小的船队进了港。他弯腰捞起最后一只，郑重地把自己的船长帽扣在了上面。"]],Jh=["邮船船长的女儿。她和妈妈有个约定，每次靠岸前都要隔着海雾互道晚安。","树屋的见习邮差。她习惯把声音画进本子里，小黄鸟是她唯一的投递员。","风车修理铺的学徒。爷爷出海后，他每天折一艘小纸船放到窗边。"],jr=["露米 · 提示","墨墨 · 描线","阿蓝 · 借风"],Pu=["指出下一步","显示所有尚需旋转的方块","每局自动校正三格，照常计步"],ya=".--.",yc=()=>({route:[],active:null,step:0,draft:"",ending:null}),ds=n=>n.route[1]??([1,2].includes(n.active)?n.active:null);function Ci(n){return n.active!==null?[n.active]:n.route.length?n.route.length<3?[1,2].filter(t=>!n.route.includes(t)):n.route.length<5?[n.route.length]:[]:[0]}function pr(n){const t=ds(n),e=n.route.length===1;return[[[0,"守灯人，你听见汽笛了吗？往常晚饭刚端上桌，妈妈的海燕号就该进港了。今天汤都凉了。"],[1,"昨晚风暴把光路刮乱了。你看，雾里还有一点金光，像有人在不停地眨眼睛。"],[0,"那是妈妈的手灯！先帮我接通码头的灯，告诉她，岸上有人在等。","board"],[0,"她看见了！可回来的灯号只闪了一半……剩下的全被雾吞了。"],[2,"树屋的铃听见了开头，风车的旗记下了结尾。可太阳一落山，夜露就会打湿墨墨的航图和我的纸船。我们先救哪一个？","fork"]],[[1,e?"趁天还亮，快帮我把这张湿透的航图摊开！小黄鸟认得上面的每一个礁石。":"天黑了，航图上的墨水已经泡散了。幸好，树屋的铃还记得最先传来的两拍。"],[1,"我第一次送信就走错了岛。后来船长教我，把每盏灯的声音画下来。你看，圆点是短音，横线是长音。"],[1,"把光送进三只回声铃。小黄鸟听见熟悉的旋律，就会跟着唱。","board"],[1,"啾，啾——！听清了吗？最前面的两拍是「短、长」。我在手记里画下来了。"],[1,e?"航图也干了！以后点「描线」，我会用粉色标出还要转的方块。走吧，去找阿蓝的后两拍。":"这次我没把信送错。带上阿蓝的旗语，咱们去听星台，把四拍都发回去。","map"]],[[2,e?"瞧，夕阳还晒得到窗台！我折了整整一百只纸灯船，今天总算能把它们晾干了。":"纸船都让夜露打湿了……算啦，旗子还能用。我可比谁都清楚它们的脾气。"],[2,"爷爷的渔船也没回来。他以前让我守在这儿读旗语。红旗要把声音拖长，黄旗只吹一小下。"],[2,"这架风车只记住了最后两拍。帮我把叶片转起来，看看哪面旗先升。","board"],[2,"先红，后黄。后两拍就是「长、短」。奇怪，爷爷出海时怎么把备用的桅杆留在了家里？"],[2,e?"纸船晾好了！以后每局可以「借风」一次，帮你转对三格。快去树屋听听头两拍！":"墨墨记下开头，我记下结尾。上听星台去，两艘船的消息也许都在那四拍里。","map"]],[[1,t===1?"航图上有一道窄缝，刚好能望见港外。等等，那是两盏灯吗？":"风把云吹开了。阿蓝，望远镜里有两点金光，近得像缝在一起。"],[0,"妈妈说过，海上看不清岸的时候，就把收到的灯号原样发回去。她才知道，我在这里。"],[1,"先接通山顶的发报灯，再把树屋的前两拍和风车的后两拍拼起来。","board"],[0,"轮到你回信了。把四拍灯号依次按出来。要是记不清，就翻翻手记。","signal"],[2,"有回音！「渔船断桅，已系拖缆。两船并行，请开宽航道。」是爷爷！原来船长一直在等他。"],[0,"码头的光只能照见一条窄路。快回镇里，钟楼上还有七盏灯。","map"]],[[2,"低潮快到了。七盏灯要是只亮中间几盏，后面的渔船就会擦上礁石。"],[0,"每次妈妈问我长大想做什么，我都说想跟她出海。今晚我才知道，留在岸上的人也能掌舵。"],[0,"守灯人，最后一段路交给你。我去把家里那盏小星星拿来。","board"],[0,"七盏全亮了！可雾还盖着最后一个弯。该给他们什么记号？","final"]]][n.active]?.[n.step]}function Kh(n,t){if(!n||!Array.isArray(n.route)||!Number.isInteger(n.step)||n.step<0||typeof n.draft!="string"||!/^[.-]{0,4}$/.test(n.draft))throw Error("Invalid story");const e=yc();for(const i of n.route){if(!Ci(e).includes(i)||!t[i].best)throw Error("Invalid route");e.route.push(i)}if(n.active!==null){if(!Ci(e).includes(n.active)||!pr(n)||n.step>2&&!t[n.active].best)throw Error("Invalid chapter")}else if(n.step!==0)throw Error("Missing chapter");if(n.active===3&&n.step===3){if(n.draft===ya)throw Error("Unsent signal")}else if(n.draft!==(n.route.includes(3)||n.active===3&&n.step>3?ya:""))throw Error("Invalid reply");if(n.route.length===5?![0,ds(n)].includes(n.ending):n.ending!==null)throw Error("Invalid ending");return n}function Sc(n,t,e){const i=n.journey,r=pr(i)?.[2];if(t==="enter"&&i.active===null&&Ci(i).includes(e))i.active=e;else{if(i.active===null)return!1;if(t==="next"&&!r)i.step++;else if(t==="solved"&&r==="board"&&n.stages[i.active].best)i.step++;else if(t==="pulse"&&r==="signal"&&[".","-"].includes(e)&&i.draft.length<4)i.draft+=e,i.draft===ya&&i.step++;else if(t==="erase"&&r==="signal"&&i.draft)i.draft=i.draft.slice(0,-1);else if(t==="complete"&&["map","fork","final"].includes(r)){if(r==="final"){if(![0,ds(i)].includes(e))return!1;i.ending=e}i.route.push(i.active),i.active=null,i.step=0}else return!1}return!0}const bo=n=>n<<1&15|n>>3,ri=n=>n!==15&&(n&n-1)!==0;function Pr(n,t,e,i,r,s,o,a){const l=Array(s*s).fill(0);for(const p of o)for(let d=1;d<p.length;d++){const _=p[d-1],g=p[d],m=[-s,1,s,-1].indexOf(g-_);if(m<0||m%2&&Math.floor(_/s)!==Math.floor(g/s))throw new Error("Invalid path in "+n);l[_]|=1<<m,l[g]|=1<<(m+2)%4}const c=o[0][0],u=l.flatMap((p,d)=>p&&!ri(p)&&d!==c&&p!==15?[d]:[]),f=l.map((p,d)=>{if(!ri(p))return p;const _=Number(a[d]);for(let g=0;g<_;g++)p=bo(p);return p});return{name:n,x:t,y:e,friend:i,clue:r,size:s,source:c,stars:u,initial:f,target:l}}const Re=[Pr("微光港",14,68,0,"点击方块旋转，让光从太阳走到星星。",3,[[6,3,4,5,2]],"000313000"),Pr("蘑菇森林",32,34,1,"三岔路可以分光。试着同时点亮三颗星。",4,[[12,8,4,5,9,10,6,2,3],[10,14,15],[5,1,0]],"0110320010300020"),Pr("麦风原野",50,67,2,"从星星往回看，先找出边角的方向。",4,[[0,1,5,4,8,9,13,14,10,6,7,11,15],[6,2,3],[13,12]],"0230132121110310"),Pr("听星台",73,24,1,"不让光路朝向边界，每条分支都有去处。",5,[[20,15,16,11,6,7,12,13,8,3,4],[6,5,0,1,2],[16,21,22,17,18,19,14,9],[18,23,24],[11,10]],"2103013210013213211303210"),Pr("星灯钟楼",86,65,0,"最后一程！让每一段光路都亮起来。",6,[[30,31,25,19,20,14,13,7,8,9,15,16,22,21,27,28,34,35],[7,6,0,1,2],[9,3,4,10,11,5],[16,17,23,29],[19,18,12],[25,26,32,33],[18,24]],"310230122313013123233121012310031020")];function Pn(n,t){const{size:e,source:i,stars:r}=n,s=new Set([i]);let o=0;for(const c of s)for(let u=0;u<4;u++){if(!(t[c]&1<<u))continue;const f=c+[-e,1,e,-1][u];u%2&&Math.floor(c/e)!==Math.floor(f/e)||!(t[f]&1<<(u+2)%4)?o++:s.add(f)}const a=r.filter(c=>s.has(c)).length,l=!o&&t.every((c,u)=>!c||s.has(u));return{lit:s,count:a,won:l,leaks:o}}function Ec(n,t){const{lit:e}=Pn(n,t),i=a=>t[a]!==n.target[a],r=[...e].find(i)??t.findIndex((a,l)=>i(l));let s=t[r],o=0;for(;s!==n.target[r]&&o<3;)s=bo(s),o++;return{index:r,times:o}}function yn(n,t){const e=n.initial.slice();for(const i of t){if(!Number.isInteger(i)||!ri(e[i]))throw Error("Invalid move");e[i]=bo(e[i])}return e}function Lu(){return{version:2,audio:!0,music:!0,motion:!0,scoreVolume:66,fxVolume:82,started:!1,journey:yc(),stages:Re.map(()=>({moves:[],best:null,solution:[],wind:!1}))}}const jh=[[],[0],[0],[1,2],[3]],bc=(n,t)=>jh[t]?.every(e=>n.stages[e].best!==null)??!1;function Du(n,t,e){const i=n.stages[t],r=Re[t];if(!i||!bc(n,t)||!Number.isInteger(e)||!ri(r.initial[e]))return!1;const s=yn(r,i.moves);return Pn(r,s).won||(i.moves.push(e),s[e]=bo(s[e]),!Pn(r,s).won)?!1:((i.best===null||i.moves.length<i.best)&&(i.best=i.moves.length,i.solution=i.moves.slice()),!0)}function Qh(n){const t=JSON.parse(n),e=Lu();for(const i of["scoreVolume","fxVolume"]){const r=t?.[i];Number.isInteger(r)&&r>=0&&r<=100&&(e[i]=r)}if(![1,2].includes(t?.version)||!Array.isArray(t.stages)||t.stages.length!==Re.length)throw Error("Invalid save");for(const i of["audio","music","motion","started"]){if(typeof t[i]!="boolean")throw Error("Invalid preference");e[i]=t[i]}return Re.forEach((i,r)=>{const{moves:s,best:o}=t.stages[r];let{solution:a}=t.stages[r];if(t.version===1&&a===void 0&&(a=o===null?[]:s),!Array.isArray(s)||o!==null&&(!Number.isSafeInteger(o)||o<=0)||!bc(e,r)&&(s.length||o!==null))throw Error("Invalid progress");if(!Array.isArray(a)||a.length!==(o??0)||o!==null&&!Pn(i,yn(i,a)).won)throw Error("Unverified result");const l=yn(i,s);if(Pn(i,l).won&&(!o||o>s.length))throw Error("Missing result");const c=t.version===1?!1:t.stages[r].wind;if(typeof c!="boolean")throw Error("Invalid wind");e.stages[r]={moves:s,best:o,solution:a,wind:c}}),t.version===2&&(e.journey=Kh(t.journey,e.stages)),e}function tf(n,t){const e=n.stages[t],i=Re[t];if(!e||n.journey.route[1]!==2||e.wind||!bc(n,t))return[];const r=[],s=yn(i,e.moves);for(;r.length<3&&!Pn(i,s).won;){const{index:o,times:a}=Ec(i,s);if(o<0)break;for(let l=0;l<a;l++)Du(n,t,o);r.push(o),s[o]=i.target[o]}return e.wind=r.length>0,r}const Qc=[[4,-1,5,7,-1,9],[8,-1,-1,4,3,2],[3,-1,4,5,-1,7],[4,-1,-1,-1,2,1],[0,-1,2,4,-1,5],[6,-1,8,7,-1,4],[3,4,5,2,-1,1],[0,-1,-1,-1,-1,-1],[7,-1,9,11,-1,12],[11,-1,-1,9,-1,7],[8,-1,7,5,-1,4],[3,-1,-1,4,5,7],[9,-1,7,4,-1,2],[3,-1,5,8,-1,7],[6,-1,4,1,-1,2],[0,-1,-1,-1,2,3]],ef=[0,5,3,0,5,1,4,0,5,2,3,1,5,3,4,0],nf=[0,2,4,5,7,9,11],rf=[0,2,3,5,7,8,10],sf=[{bpm:68,key:60,lead:"piano",start:0},{bpm:83,key:62,lead:"reed",start:0},{bpm:96,key:65,lead:"piano",start:4},{bpm:75,key:60,lead:"flute",start:8},{bpm:98,key:62,lead:"cello",start:12,minor:!0},{bpm:77,key:63,lead:"bell",start:8},{bpm:58,key:62,lead:"flute",start:0},{bpm:61,key:60,lead:"piano",start:12}];function of(n,t,e=0){const i=sf[n],r=(i.start+Math.floor(t/6))%16,s=t%6,o=ef[r],a=Qc[r][s],l=20/i.bpm,c=p=>i.key+12*Math.floor(p/7)+(i.minor?rf:nf)[(p%7+7)%7],u=[];if(!s){u.push(["bass",c(o-14),l*6.3,.099,-.09]);for(const p of[0,2,4])u.push(["strings",c(o+p-7),l*7,.037,(p-2)*.23])}const f=n>=1&&n<=5;if(f&&e>=3&&a<0&&(u.push(["harp",c(o+(s<3?7:4)),l*3,.043,.57]),e>=6&&s>=3&&u.push(["flute",c(o),l*2.4,.034,-.53])),f||s%3!==1){const p=n===2?[0,4,9,7,9,4]:[0,4,7,9,7,4],d=o-7+p[s];u.push(["harp",c(d),1.35,s%3===0?.075:.048,s%2?.36:-.39])}if(a>=0){const p=Qc[r].slice(s+1).findIndex(g=>g>=0),d=p<0?6-s:p+1,_=i.lead==="cello"?-7:0;u.push([i.lead,c(a+_),d*l+.32,.105,.1]),(n===5||n===6)&&u.push(["strings",c(a-7),d*l+.4,.048,-.24])}return t>=96&&s===3&&r%2&&u.push(["bell",c(o+11),1.7,.032,-.46]),f&&s%3===0&&u.push(["drum",37,.32,n===4?.108:.07,0]),{voices:u,interval:l,sub:s,travel:f}}let Vt,tn,Gr,Qr,Ce,Sa,co,sr,lo,Ea,Pi=0,Iu=0,jn=0,qr=!1,tl=-1,eo=-1;const zi=new Map,Uu={};let Tc=0;const af={piano:[1,.42,.21,.11,.078,.025,.015],harp:[1,.44,.12,.035,.064,.02],bass:[1,.26,.086,.032],flute:[1,.115,.048,.017],strings:[1,.39,.28,.14,.108,.075,.04,.022],reed:[1,.15,.24,.09,.042],cello:[1,.59,.35,.32,.17,.142,.09,.07,.044],bell:[1,.055,.28,.006,.086],drum:[1,.18],sine:[1]},el=n=>440*2**((n-69)/12);function ar(n,t=1){const e=Vt.createGain();return e.gain.value=t,e.connect(n),e}function kn(n,t,e=.04){n.gain.setTargetAtTime(t,Vt.currentTime,e)}function Nu(n,t=0){const e=Vt.createBuffer(t?2:1,Math.floor(Vt.sampleRate*n),Vt.sampleRate);for(let i=0;i<e.numberOfChannels;i++){const r=e.getChannelData(i);let s=0;for(let o=0;o<r.length;o++){const a=Math.random()*2-1;s=.65*s+.35*a,r[o]=t?s*(1-o/r.length)**t:a}}return e}function cf(){Ea=Nu(2.8);const n=Vt.createBufferSource();n.buffer=Ea,n.loop=!0,sr=Vt.createBiquadFilter(),sr.type="bandpass",sr.frequency.value=580,sr.Q.value=.64,co=ar(Ce,0),n.connect(sr).connect(co),n.start(),lo=ar(Ce,0);for(const t of[65,67.1,131]){const e=Vt.createOscillator();e.frequency.value=t,e.connect(lo),e.start()}}function lf(){Vt=new AudioContext({latencyHint:"interactive"});const n=Vt.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=7,n.ratio.value=9,n.attack.value=.003,n.release.value=.19,n.connect(Vt.destination),Gr=ar(n,0),Qr=ar(Gr,0),Ce=ar(Gr,0);const t=Vt.createConvolver();t.buffer=Nu(1.72,3.3),Sa=ar(Gr,.22),t.connect(Sa),Qr.connect(t);for(const[e,i]of Object.entries(af))Uu[e]=Vt.createPeriodicWave(new Float32Array(i.length+1),Float32Array.from([0,...i]));cf(),jn=Vt.currentTime,setInterval(Bu,32),document.addEventListener("visibilitychange",()=>{document.hidden?Vt.suspend():Fu()})}function Fu(){Vt.state!=="running"&&!document.hidden&&Vt.resume().catch(()=>console.warn("Audio paused until next input"))}function Ou(n,t,e,i,r){if(zi.size>=58){let s=1/0,o;for(const[l,c]of zi){const u=c.priority+c.level*Math.max(.01,c.end-Vt.currentTime);u<s&&(o=l,s=u)}const a=zi.get(o);a.gain.gain.cancelScheduledValues(Vt.currentTime),kn(a.gain,0,.004),o.stop(Vt.currentTime+.025),zi.delete(o)}zi.set(n,{gain:t,end:e,priority:i,level:r}),n.onended=()=>zi.delete(n),n.stop(e+.01)}function un(n,t,e,i,r,s,o=0,a=0){const l=Vt.createOscillator(),c=Vt.createStereoPanner(),u=Vt.createGain(),f=["flute","strings","reed","cello"].includes(e),p=e==="strings"?.22:f?.052:e==="drum"?.004:.009;if(l.setPeriodicWave(Uu[e]),l.frequency.setValueAtTime(el(i),t),(a||e==="drum")&&l.frequency.exponentialRampToValueAtTime(el(i+(a||-12)),t+r*.86),f)for(let _=1;_<r*10;_++)l.detune.linearRampToValueAtTime(_%2?-4:4,t+_*.1);c.pan.value=o;const d=u.gain;d.setValueAtTime(0,t),d.linearRampToValueAtTime(s,t+Math.min(p,r*.4)),f?d.linearRampToValueAtTime(s*.7,t+r*.68):d.exponentialRampToValueAtTime(s*.23,t+r*.39),d.exponentialRampToValueAtTime(7e-5,t+r),l.connect(u).connect(c).connect(n),l.start(t),Ou(l,u,t+r,n===Ce?2:0,s)}function or(n,t,e,i,r,s=Ce){const o=Vt.createBufferSource(),a=Vt.createBiquadFilter(),l=Vt.createGain();o.buffer=Ea,a.type="bandpass",a.Q.value=.83,a.frequency.setValueAtTime(t,n),a.frequency.exponentialRampToValueAtTime(e,n+i),l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(r,n+Math.min(.16,i*.24)),l.gain.exponentialRampToValueAtTime(1e-4,n+i),o.connect(a).connect(l).connect(s),o.start(n,Math.random()*.7),Ou(o,l,n+i,1,r)}function Bu(){if(!(!Vt||Vt.state!=="running"||!tn.audio||!tn.music||document.hidden||qr))for(jn<Vt.currentTime-.06&&(jn=Vt.currentTime);jn<Vt.currentTime+.12;){const{voices:n,interval:t,travel:e,sub:i}=of(Pi,Iu++,Tc);for(const r of n)un(Qr,jn,...r);e&&(i===2||i===5)&&or(jn,5e3,2100,.125,.04,Qr),jn+=t}}function zu(){if(!Vt||!tn)return;const n=tn.music?tn.scoreVolume/100:0;kn(Gr,tn.audio?.86:0,.012),kn(Ce,tn.fxVolume/100),kn(Qr,qr?0:n,.065),kn(Sa,qr||!tn.music?0:.25),(!Pi||Pi>5||qr)&&(kn(co,0,.18),kn(lo,0,.09))}function mr(n){tn=n,window.AudioContext&&(Vt||lf(),Fu(),zu(),Bu())}function Hu(n,t=!1){n!==Pi&&(Pi=n,Iu=0,Tc=0,Vt&&(jn=Vt.currentTime+.11)),qr=t,eo=-1,zu()}function uf(n){if(Tc=n.combo,!Vt||!tn.audio||Vt.currentTime-eo<.085)return;eo=Vt.currentTime;const t=n.boost?1.82:n.stun?.42:n.wind?1.48:1;sr.frequency.setTargetAtTime((460+Math.abs(n.vx)*31+n.y*19)*t,eo,.12),kn(co,(Pi===4?.119:.068)*t,.1),kn(lo,(.008+.003*Math.abs(n.vx/9))*t,.09)}function hf(n){if(!Vt||!tn.audio||document.hidden)return;const t=Vt.currentTime,e=Math.max(-.85,Math.min(.85,n*.6));un(Ce,t,"reed",55,.3,.117,e,-5),un(Ce,t+.125,"reed",50,.34,.106,e,-3)}function ba(n){!Vt||!tn.audio||un(Ce,Vt.currentTime,"sine",72,n==="."?.21:1.35,.23)}function Le(n,t=0){if(!Vt||!tn.audio||document.hidden)return;const e=Vt.currentTime;if(n==="hover"){if(e-tl<.11)return;tl=e}const i=[60,62,65,60,62,63,62,60][Pi];if(n==="harbour"){for(const l of[0,1.05])un(Ce,e+l,"reed",50,.86,.126,.25,1),un(Ce,e+l,"cello",43,.94,.084,.18,1),or(e+l,880,250,.89,.09);return}const r=[0,2,4,7,9,12][Math.max(0,t-1)%6],s={hover:[19],tap:[7,14],turn:[0],light:[12,16,19],win:[0,7,14,16,19,24],wind:[0,7,12,19],dodge:[7,14,21],guard:[19,14,12,7],beacon:[7+r,14+r],takeoff:[0,7,12,14,19],hit:[7+r,12+r],perfect:[7+r,12+r,19+r],blue:[12,19,21,26],relay:[7,14,19,24,26,31],shield:[0,12,19,24],miss:[4,0]};if((n==="boost"||n==="takeoff")&&(or(e,210,3800,1.28,.42),un(Ce,e,"bass",40,.83,.19,-.1,18)),(n==="storm"||n==="shield")&&(or(e,2500,95,1.3,.65),un(Ce,e,"cello",47,1,.24,0,-16)),n==="relay")for(const l of[.06,.21])un(Ce,e+l,"flute",86,.16,.082,.49,10);n==="miss"&&or(e,900,170,.55,.15),(n==="wind"||n==="dodge")&&(or(e,340,2020,1.08,.31),un(Ce,e,"flute",60,.67,.085,-.3,12)),n==="beacon"&&un(Ce,e+.19,"strings",i+7,1.86,.11,.32);const o=n==="hover"||n==="tap",a=n==="win"||n==="takeoff";s[n]?.forEach((l,c)=>un(Ce,e+c*(a?.133:.068),o?"harp":n==="miss"?"flute":"bell",i+l,a?1.75:o?.32:.72,n==="hover"?.032:o?.088:.154,c%2?.16:-.16))}const ff={music:'<path d="M9 17V6l12-3v11M9 10l12-3"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="18" cy="14.5" rx="3" ry="2.5"/>',sparkles:'<path d="M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM19 2v6m-3-3h6M4 3v4M2 5h4"/>',plane:'<path d="M2 10 22 2l-8 20-4-8-8-4Zm8 4L22 2"/>',pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',boost:'<path d="m5 19 7-7 7 7M5 12l7-7 7 7"/>',mail:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',play:'<path d="M6 4q0-2 2-1l13 8q2 1 0 2L8 21q-2 1-2-1Z" fill="currentColor" stroke="none"/>',book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M6 9l2 .4M6 13l2 .4"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',exit:'<path d="M9 4v5H4m11-5v5h5m0 6h-5v5M4 15h5v5"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="m10 2-.6 2.5-2 .9L5 4.3 2.5 8.5l2 1.8v3.4l-2 1.8L5 19.7l2.4-1.1 2 .9L10 22h4l.6-2.5 2-.9 2.4 1.1 2.5-4.2-2-1.8v-3.4l2-1.8L19 4.3l-2.4 1.1-2-.9L14 2Z"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',map:'<path d="M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15"/>',undo:'<path d="M9 4 3 10l6 6M3 10h11a7 7 0 0 1 7 7v3"/>',restart:'<path d="M3 4v6h6m-6 0a9 9 0 1 1 .6 6"/>',hint:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4"/>',star:'<path fill="currentColor" d="m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z"/>',check:'<path d="m4 12 5 5L20 6"/>',home:'<path d="m2 11 10-9 10 9m-17-2v12h5v-7h4v7h5V9"/>'},Se=n=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ff[n]}</svg>`,Me=[{name:"微光港",need:6,count:12,from:"露米",intro:"星灯在发亮！穿过金环，找回妈妈的邮袋签。"},{name:"风车坡",need:8,count:14,from:"阿蓝",intro:"穿进青色风洞，借风加速，还能充满冲刺。"},{name:"回声林",need:10,count:16,from:"墨墨",intro:"跟着摇摆的音符飞。连穿三环，回声能护你一次。"},{name:"暮紫海峡",need:12,count:18,from:"阿蓝",intro:"看准红雷之间的缺口，或冲刺撞破电网！"},{name:"月牙灯塔",need:15,count:20,from:"露米",intro:"送满十五封信，点亮七盏灯。每点一盏都能充能。"}],nl=(n,t)=>Math.max(-t,Math.min(t,n)),df=[null,[[0,0],[-3,.3],[-5,1.2],[-5,2.6],[-1,3],[4,2],[5,0],[5,-2],[0,-2.5],[-4,-2],[-5,0],[-4,2],[0,2.4],[3,.3]],[[0,1],[3,2],[5,0],[3,-2],[0,0],[-3,2],[-5,0],[-3,-2],[0,0],[3,-2],[5,0],[3,2],[0,1],[-4,0],[-3,-2],[0,0]],[[2,0],[4,1],[5,-2],[0,-2.8],[-5,-1],[-4,2],[0,3],[4,2],[5,-1],[2,-2],[-2,-3],[-5,-1],[-5,2],[0,2],[5,2],[4,-1],[1,-2],[-2,0]],[[0,-2],[2,0],[3,2],[1,3],[-2,3],[-4,1],[-4,-2],[-2,-3],[2,-3],[5,-1],[5,2],[2,3],[-2,3],[-5,1],[-5,-2],[-2,-3],[1,-2],[4,1],[2,3],[0,0]]],il=["沿星光飞行，准星变青表示已经对准。蓝环更窄，一次可收两张邮袋签。","青色风洞会短暂加速并补满冲刺。可以绕开风洞，留出转向时间。","星环随旋律摆动。每连穿三环获得一次回声保护，能抵消一次雷击或漏环断连。","红雷排成上下或左右两路电网。飞过缺口获得额外分数，冲刺可击穿电网。","每收两封信点亮一盏灯，最后一盏需要十五封。灯亮时补充半格能量。"];function pf(n){const t=[];let e=46;for(let i=0;i<Me[n].count;i++){const[r,s]=df[n]?.[i]??(i?[Math.sin(i*.79)*3.7,Math.cos(i*.79*1.39)*1.65]:[0,0]),a=i>=2&&(i+n)%3===0?{x:r-(Math.sign(r)||1)*5.1,y:s-(Math.sign(s)||1)*2.55,z:e}:null,l=t.at(-1),c=i?{x:(r+l.x)/2,y:(s+l.y)/2,z:(e+l.z)/2}:null,u=n===1&&[2,6,10,13].includes(i)?{...c,x:c.x*.8}:null,f=n===3&&i>1&&i%2===0,p=f||n===2&&[4,9,14].includes(i)||n===4&&i>2&&i%4===0?c:null,d=p?[p]:[];if(f){const _=i%4===0?1:0,g=1-_;d.length=0;for(const m of[-2,-1,1,2])d.push({...c,x:c.x+_*m*3.5,y:c.y+g*m*3.5})}t.push({x:r,y:s,z:e,baseX:r,baseY:s,blue:a,storm:p,hazards:d,gust:u,wall:f}),e+=n===0?36:n===1?u?32:39:n===2?32:n===3?i%2?44:29:[36,31,38,42][i%4]}return t}function mf(n){return n>=15?7:Math.min(6,Math.floor(n/2))}function gf(n){const t=n.gates[n.next];return!t?.storm||n.boost||n.echo||t.storm.z<=n.z||t.storm.z-n.z>14?null:t.hazards.find(e=>Math.hypot(e.x-n.x,e.y-n.y)<1.82)??null}function rl(n){const t=Math.max(0,Math.min(1,(Math.abs(n)-4)/42));return Math.sign(n)*t*(.48+.52*t)}function sl(n,t,e,i){const r=t===0?29:n*t<0?25:17;return n+(t-n)*-Math.expm1(-e*(i?r*1.15:r))}function _f(n){for(let t=n.next;t<Math.min(n.next+5,n.gates.length);t++){const e=n.gates[t],i=n.time*Math.PI*.625+t*1.4;e.x=e.baseX+Math.sin(i)*1.03,e.y=e.baseY+Math.cos(i)*.72,e.blue&&(e.blue.x=e.x-(Math.sign(e.baseX)||1)*5.1,e.blue.y=e.y-(Math.sign(e.baseY)||1)*2.55)}}function vf(n,t=!1,e=[]){const i=e[n]?.choice;return{index:n,gentle:t,gates:pf(n),x:0,y:0,z:0,vx:0,vy:0,time:0,next:0,combo:0,chain:0,goldRadius:n===4&&i===0?2.78:2.36,blueRadius:n===4&&i===1?2.12:1.53,sail:n===4&&i===2,repair:n===3&&i===1,wind:0,rides:0,echo:n===3&&i===0,notes:0,saves:0,dodges:0,lamps:0,mail:0,hit:0,blue:0,relay:0,energy:1,boost:0,score:0,stun:0,done:!1}}function xf(n){return n.boost>0||n.energy<1||n.done||n.stun>0?!1:(n.boost=2.65,n.energy=0,!0)}function Mf(n,t,e,i,r){if(n.done)return;n.time+=t,n.boost=Math.max(0,n.boost-t),n.stun=Math.max(0,n.stun-t),n.wind=Math.max(0,n.wind-t),n.index===2&&_f(n);const s=[11.7,13.2,13.6,16.6,17.6][n.index]*(n.boost?1.64:n.stun?.56:n.wind?1.35:1)*(n.gentle?.68:1);n.vx=sl(n.vx,e*(n.gentle?6.8:9),t,n.gentle),n.vy=sl(n.vy,i*(n.gentle?5.2:7),t,n.gentle),n.x=nl(n.x+n.vx*t,8.4),n.y=nl(n.y+n.vy*t,4.9),Math.abs(n.x)>=8.4&&(n.vx=0),Math.abs(n.y)>=4.9&&(n.vy=0);const o=n.z;n.z+=t*s;const a=n.gates[n.next],l=f=>Math.hypot(f.x-n.x,f.y-n.y);if(a.gust&&o<a.gust.z&&n.z>=a.gust.z&&l(a.gust)<1.86&&(n.rides++,n.wind=1.65,n.energy=1,n.score+=160,r("wind",160)),a.storm&&o<a.storm.z&&n.z>=a.storm.z&&(a.hazards.some(f=>l(f)<1.62)?n.echo&&!n.boost?(n.echo=!1,n.saves++,r("guard")):n.boost?(n.score+=300,r("shield",300)):n.repair?(n.repair=!1,n.energy=1,n.saves++,r("repair")):(n.stun=1.1,n.combo=0,n.energy=Math.max(0,n.energy-.25),r("storm")):a.wall&&l(a.storm)<1.85&&(n.dodges++,n.score+=240,r("dodge",240))),n.z<a.z)return;const c=a.blue&&l(a.blue)<n.blueRadius,u=l(c?a.blue:a);if(c||u<n.goldRadius){n.combo++,n.chain=Math.max(n.combo,n.chain),n.hit++,n.index===2&&n.combo%3===0&&(n.echo=!0,n.notes++);const f=c&&n.boost>0;if(n.mail+=f?3:c?2:1,n.index===4){const d=mf(n.mail);d>n.lamps&&(n.energy=Math.min(1,n.energy+.5*(d-n.lamps))),n.lamps=d}f&&n.relay++,c&&n.blue++,n.energy=Math.min(1,n.energy+(c?.67:.34)+(n.sail?.17:0));const p=((c?230:100)+(u<.85?50:0)+25*Math.min(8,n.combo-1))*(n.boost?2:1)+(f?300:0);n.score+=p,r(f?"relay":c?"blue":u<.85?"perfect":"hit",p)}else n.echo?(n.echo=!1,n.saves++,r("guard")):(n.combo=0,r("miss"));n.next++,n.done=n.next===n.gates.length}function uo(n){let t;try{t=JSON.parse(n)}catch{}return Me.map(({count:e},i)=>{const r=t?.[i],s=(o,a)=>Number.isInteger(o)&&o>=0&&o<=a?o:0;return{score:s(r?.score,1e6),mail:s(r?.mail,e*2),hit:s(r?.hit,e)}})}function Pe(n){const t=Me.findIndex((e,i)=>n[i].mail<e.need);return t<0?Me.length:t}function yf(n,t){if(!t.done||t.index>Pe(n))return!1;const e=n[t.index],i=t.score>e.score;for(const r of["score","mail","hit"])e[r]=Math.max(e[r],t[r]);return i}const ol="starlit-town.rescue.v1",Ri=[Re[0],Re[2]],Vu=".--.",al=["万家灯火","小鸟的邮路","纸船的港湾"],Sf=["残缺的求救信","风车航图","四拍回信","海峡接应","归航灯号"],Ta=["六张邮袋签拼成一张图。妈妈在风车旁画了一只小船，船底压着阿蓝家的印章。","拼好航图，阿蓝发现爷爷早已标出了避风线。图上的墨线穿过回声林，背面写着「最后两拍，长、短」。","墨墨从树梢录下妈妈的声音。「我在暮紫海峡，拖着一条……」一声雷响，录音断了。","两艘船共用一根缆绳！海燕号折返救下了阿蓝爷爷的渔船，雷击烧毁了发报机。拖缆一转弯，渔船就会撞上浅滩。得照亮航道两边！","七盏引航灯把浅滩照得透亮。妈妈解开拖缆，先让爷爷的渔船驶过防波堤。紧接着，港口响起熟悉的两声汽笛。"],cl=["寻回海燕号的邮袋签","收齐吹散的航图","录下海峡的回音","追踪两艘船的灯火","点亮七盏引航灯"],Ef=[["露米","守灯人，妈妈的海燕号还没回来。刚才海上的灯一盏盏灭了……汤都凉了。听，码头下面有东西在响。"],["阿蓝","这只船印是爷爷刻的！我把风车拆开修到一半，就再也没等到他回来教我。能陪我把最后几段接好吗？"],["墨墨","我一直不敢开口唱。小黄鸟却跟着我哼，把树屋顶上的铃都叫醒了。我听出前两拍是短、长。航图上的后两拍呢？"],["阿蓝","那条船会不会是爷爷的？我想冲过去看看……等等，我先把引擎修好。海峡里只能带一套备用装置，你来选。"],["露米","小时候妈妈总在窗前给我留一盏灯。今晚换我带她回家。把收来的星光分到两边，照出一条够两艘船走的路吧。"]],bf=[["露米","小黄鸟叼来了妈妈的邮袋签！它在蓝环探路，我的星灯能认出邮戳。顺着光找齐六张签，就知道她去了哪里。"],["阿蓝","风车转了！爷爷的航图却被吹成了八片。我来报风向，钻进青色风洞就能追上它们。"],["墨墨","收到回声了！我来唱，你跟着音符飞。三次连音能织成一层护盾。再收齐十段回音，就能听清船长的话。"],["墨墨","小黄鸟发现了第二串灯火。穿过雷网中间的青色缺口，追上十二处灯火，看看海燕号到底在拖着什么。"],["露米","十五封家书，七盏灯。第一盏我来点，最后一盏，我们一起！"]],Tf=["星灯感应","风向预报","回声护盾","蓝环探路"],ku=["露米","阿蓝","墨墨","小黄鸟"],Af=[0,2,1,1];function Aa(){return{log:uo(null),chapters:Array.from({length:5},()=>({opened:!1,found:0,moves:[],signal:"",choice:null,ready:!1})),read:!1}}function ho(n,t){return t.opened?n<2?(n!==0||t.found===3)&&Pn(Ri[n],yn(Ri[n],t.moves)).won:n===2?t.signal===Vu:Number.isInteger(t.choice)&&t.choice>=0&&t.choice<(n===3?2:3):!1}function Wr(n,t,e,i){const r=n.chapters[t];if(!r||t!==Pe(n.log)||r.ready)return!1;if(e==="open")r.opened=!0;else if(r.opened)if(e==="depart"&&ho(t,r))r.ready=!0;else if(t===0&&e==="find"&&(i===1||i===2)&&!(r.found&i))r.found|=i;else if(t<2&&(t===1||r.found===3)){const s=Ri[t];if(e==="undo"&&r.moves.length)r.moves.pop();else if(e==="reset")r.moves=[];else if(e==="turn"&&Number.isInteger(i)&&ri(s.initial[i])&&r.moves.length<2048&&!ho(t,r))r.moves.push(i);else return!1}else if(t===2&&e==="tap"&&(i==="."||i==="-")&&r.signal.length<4)r.signal+=i;else if(t===2&&e==="clear")r.signal="";else if(t>=3&&e==="pick"&&Number.isInteger(i)&&i>=0&&i<(t===3?2:3))r.choice=i;else return!1;else return!1;return!0}function wf(n){const t=Aa();let e;try{e=JSON.parse(n)}catch{return t}const i=uo(JSON.stringify(e?.log));for(let r=0;r<5;r++){const s=e?.chapters?.[r];if(s?.opened!==!0)break;Wr(t,r,"open");for(const a of[1,2])s.found&a&&Wr(t,r,"find",a);if(r<2&&Array.isArray(s.moves)&&s.moves.length<=2048&&(r||t.chapters[0].found===3))try{yn(Ri[r],s.moves),t.chapters[r].moves=s.moves}catch{}if(r===2&&typeof s.signal=="string"&&/^[.-]{0,4}$/.test(s.signal)&&(t.chapters[r].signal=s.signal),Wr(t,r,"pick",s.choice),s.ready!==!0||!Wr(t,r,"depart"))break;const o=i[r];if(o.mail<o.hit||o.mail>3*o.hit||o.score<100*o.hit||(t.log[r]=o,Pe(t.log)===r))break}return t.read=Pe(t.log)===5&&e?.read===!0,t}function Rf(n,t){return!n.chapters[t.index]?.ready||!t.done||t.index>Pe(n.log)?!1:yf(n.log,t)}const He=(n,t,e="")=>`<button data-quest="${n}" class="${e}">${t}</button>`,Gu=n=>n===3?`<svg class="postBird" viewBox="0 0 100 100" aria-hidden="true">
  <defs><linearGradient id="canary" x2="0" y2="1"><stop stop-color="#fff286"/><stop offset="1" stop-color="#ed8a20"/></linearGradient></defs>
  <path d="M27 60 Q9 56 4 46 Q4 68 28 73 M43 79 l-6 9 m20-10 5 9" stroke="#ae4b27" stroke-width="5" fill="#ffbc28" stroke-linecap="round"/>
  <path d="M23 60 Q19 28 45 28 l-5-10 14 6 7-11 1 14 Q83 32 80 58 Q81 80 53 82 Q28 82 23 60" fill="url(#canary)" stroke="#9b4c27" stroke-width="2"/>
  <ellipse cx="59" cy="67" rx="17" ry="12" fill="#fff4ba"/>
  <path d="M75 47 94 51 75 57Z" fill="#ff7321" stroke="#c55628" stroke-width="2"/>
  <circle cx="65" cy="43" r="6" fill="#372038"/><circle cx="67" cy="41" r="2" fill="white"/>
  <ellipse cx="54" cy="51" rx="6" ry="3" fill="#fa8853"/>
  <path d="M75 57 Q48 66 30 52 L19 69 38 65" stroke="#d93932" stroke-width="6" fill="none"/>
  <path d="M49 61 Q29 58 20 68 Q37 85 49 61" fill="#ffcd42" stroke="#d67a25" stroke-width="2"/>
</svg>`:`<div class="friend friend${Af[n]}" aria-hidden="true"></div>`,Lr=(n,t)=>He(n,t,"depart"),Uo=([n,t])=>`<div class="line">${Gu(ku.indexOf(n))}<div><b>${n}</b><p>${t}</p></div></div>`,Cf=n=>[...n].map(t=>t==="."?"短":"长").join("　"),ll=["星灯扩大金环的感应范围","小黄鸟在分岔引路，蓝环更宽","阿蓝用纸帆储风，穿环额外充能"],ul=["墨墨挡住首次雷击或漏环","阿蓝自动修复首次雷击并补满能量"],Pf=["露米踮起脚，把那颗歪星星放在窗前。对岸的面包店、裁缝铺，一扇接一扇窗亮了起来。","墨墨站上最高的木箱，把回港的歌唱给全镇听。小黄鸟衔着盖满邮戳的航图，稳稳落在她肩头。","阿蓝折的纸船一只接一只漂到爷爷脚边。爷爷把旧船长帽往他头上一扣。「下回换你掌舵。」"];function Lf({ui:n,quest:t,save:e,render:i,dock:r,fly:s,toolbar:o,graphic:a,toast:l,archive:c,career:u}){let f,p=-1;const d=()=>clearTimeout(f);function _(){d();const v=t(),A=Pe(v.log),w=v.chapters[A];if(A===5)return m();const y=A===0&&!w.opened,D=ho(A,w),b=y?"迟到的邮船":Me[A].name,S=`<header>${He("back",Se("home")+"<span>返港</span>","returnDock")}<div><small>${A===0&&!D?"序章":"第 "+(A+1)+" 章"}</small><h2>${b}</h2></div></header>`;let P;if(!w.opened)P=`<div class="talk">${Uo(Ef[A])}${Lr("open",["调查码头","修复风车","听取灯号","商量对策","发出归航信号"][A])}</div>`;else if(D){document.querySelector("#notice").textContent="";const V=["露米登艇 · 小黄鸟探路","风车已启动 · 阿蓝登艇","灯号已接通 · 墨墨加入",ul[w.choice],ll[w.choice]][A];P=`<div class="talk">${Uo(bf[A])}<div class="departBox"><small>${V}</small>${Lr("depart",["出港搜寻","追赶航图","循声飞行","穿过海峡","为船引航"][A])}${A>=3?He("rethink","重新选择"):""}</div></div>`}else if(A===0&&w.found!==3){const V=w.found,Y=V===1?"「海燕号……灯灭……沿邮袋……」后半页湿透了。旧飞艇还缺一枚保险栓。":V===2?"工具箱里有备用保险栓。听！水边又传来了敲击声。":"水面上有个亮点。还有，妈妈的工具箱留在栈桥上了。";P=`${V&1?"":He("find1",Se("mail")+"漂流瓶","spot bottle")}
        ${V&2?"":He("find2",Se("settings")+"工具箱","spot tools")}
        <div class="talk">${Uo(["露米",Y])}<strong>码头线索　${V?1:0} / 2</strong></div>`}else if(A<2){const V=Ri[A],Y=yn(V,w.moves),{lit:X,count:Z}=Pn(V,Y),Q=Y.map((k,nt)=>{const _t=a(k,nt===V.source,V.stars.includes(nt)),vt="tile"+(X.has(nt)?" lit":"")+(p===nt?" hinted":"");return ri(k)?`<button data-quest="turn${nt}" class="${vt}" aria-label="旋转第${nt+1}格">${_t}</button>`:`<div class="${vt} fixed">${_t}</div>`}).join("");P=`<div class="workshop"><section><h2>${A?"接通风车的三条支路":"修复旧飞艇"}</h2>
        <p>${A?"阿蓝把叶片固定好了。接通三颗星，让风车吹干航图。":"装上保险栓，接通引擎。瓶里的求救信写着「沿邮袋找我」。"}</p>
        <p>点击方格旋转，接通太阳与星星，别留下断口。</p>
        <strong>${Z} / ${V.stars.length} 盏　·　${w.moves.length} 步</strong>
        <div class="toolsRow">${He("hint","提示")}${He("undo","撤销")}${He("reset","重置")}</div></section>
        <div class="board" style="--n:${V.size}">${Q}</div></div>`}else if(A===2){const V=w.signal.length===4;P=`<div class="workshop signalBox"><section><h2>树屋的四拍灯号</h2>
        <p>墨墨听到的前两拍是「短、长」。航图背面记着「长、短」。按顺序回应海燕号。</p>
        <div class="notes" aria-live="polite">${[0,1,2,3].map(Y=>`<b>${Cf(w.signal[Y]||"")||"·"}</b>`).join("")}</div>
        <strong>${V?"没有回音，清空后再试一次。":"已回应 "+w.signal.length+" / 4 拍"}</strong>
        <div class="toolsRow">${V?"":He("short","短音")+He("long","长音")}${He("listen","重听")}${He("clear","清空")}</div></section></div>`}else P=`<div class="workshop choices"><section><h2>${A===3?"谁来守住引擎？":"用什么迎接海燕号？"}</h2>
        ${(A===3?ul:ll).map((Y,X)=>He("pick"+X,`<b>${A===3?["回声护盾","应急修理"][X]:al[X]}</b><span>${Y}</span>`)).join("")}</section></div>`;i("tale",`<div class="chapterArt art${A}"></div>${S}${o()}${P}`);const O=n.querySelector("[data-quest=undo]");O&&(O.disabled=!w.moves.length)}function g(){const v=t(),A=Pe(v.log),w=ku.map((y,D)=>(D===3?v.chapters[0].ready:A>D||v.chapters[D].ready)?`<div>${Gu(D)}<b>${y}</b><small>${Tf[D]}</small></div>`:"").join("");i("journal",`<div class="airPanel"><h2>守灯人的航海日志</h2>
      <p>${A<5?"追寻海燕号　·　"+Me[A].name:"灯火归来　·　主线 100%"}</p>
      ${w?`<div class="shipmates">${w}</div>`:"<p>微光港的灯灭了。去码头找露米，查清最后一艘邮船去了哪里。</p>"}
      ${Ta.slice(0,A).map((y,D)=>`<blockquote><b>${Me[D].name}　·　${Sf[D]}</b><br>${y}</blockquote>`).join("")}
      <div class="skyBtns">${Lr("resume",A===5?"重温结局":"继续主线")}${He("back","返回港口")}</div>
      <p class="archive">历次最高分　${u().map(y=>y.score).join(" / ")}</p>
      ${He("archive","旧版故事存档 · 小镇往事","legacy")}</div>`)}function m(){const v=t();if(Pe(v.log)!==5)return r();const A=v.chapters[4].choice;i("reunion",`<section class="reunite"><small>终章　·　${al[A]}</small><h2>灯火归来</h2>
      <p>${Pf[A]}</p><p>妈妈刚踏上栈桥，露米就扑进她怀里。「汤都凉啦。」<br>「那就一起回家，再热一遍。」</p>
      ${Lr("letter","拆开妈妈的回信")}</section>`),Le("harbour")}function h(){d();let v=0;const A=()=>{const w=n.querySelector(".notes");if(!w)return;for(const[D,b]of[...w.children].entries())b.classList.toggle("heard",D===v);if(v===4)return;const y=Vu[v++];ba(y),f=setTimeout(A,y==="."?380:1250)};A()}function E(v){const A=t(),w=Pe(A.log),y=A.chapters[w];if(d(),p=-1,v==="back")return r();if(v==="archive")return c();if(v==="resume")return M();if(v==="letter"&&w===5){A.read=!0,e(),i("epilogue",`<div class="lastLetter">
        <div class="postmark">${Se("mail")} 海燕号　·　主线 100%</div><h2>寄给守灯人的信</h2>
        <p>灯灭的时候，露米一定又把汤热了一遍吧。</p>
        <p>我掉头去救那条渔船时，最怕你们以为我忘了回家的路。直到听见那四拍，短、长、长、短。那是我哄她睡觉的歌。</p>
        <p>谢谢你们。今晚轮到我守灯，换你们睡个好觉。</p>
        <div class="sign">海燕号船长　露米的妈妈</div>
        <div class="skyBtns">${Lr("back","回到微光港")}<button data-fly="map">查看航线</button></div></div>`);return}if(!y)return;if(v==="listen")return h();if(v==="rethink"&&w>=3&&!y.ready)return y.choice=null,e(),_();if(v==="hint"){const b=Ec(Ri[w],yn(Ri[w],y.moves));p=b.index,l("转动发光的方格 "+b.times+" 次")}else{const[,b,S]=v.match(/^([a-z]+)(\d*)$/),P=b==="short"||b==="long",O=P?b==="short"?".":"-":Number(S);if(!Wr(A,w,P?"tap":b,O))return;if(e(),v==="depart")return s(w);P&&ba(O),ho(w,y)?Le("light"):P||Le(b==="find"?"hit":"turn")}_(),v==="open"&&w===2&&h();const D=n.querySelector('[data-quest="turn'+p+'"]')||n.querySelector('[data-quest="'+v+'"]');document.body.classList.contains("keyboard")&&D?.focus()}function M(){const v=t(),A=Pe(v.log);if(p=-1,A===5)return m();if(v.chapters[A].ready)return s(A);_()}return{act:E,stop:d,journal:g,reunion:m,resume:M}}const Ac="180",Df=0,hl=1,If=2,Wu=1,Uf=2,Vn=3,si=0,We=1,en=2,ei=0,lr=1,fo=2,fl=3,dl=4,Nf=5,Ei=100,Ff=101,Of=102,Bf=103,zf=104,Hf=200,Vf=201,kf=202,Gf=203,wa=204,Ra=205,Wf=206,Xf=207,$f=208,qf=209,Yf=210,Zf=211,Jf=212,Kf=213,jf=214,Ca=0,Pa=1,La=2,gr=3,Da=4,Ia=5,Ua=6,Na=7,Xu=0,Qf=1,td=2,ni=0,ed=1,nd=2,id=3,rd=4,sd=5,od=6,ad=7,$u=300,_r=301,vr=302,Fa=303,Oa=304,To=306,Ba=1e3,Ti=1001,za=1002,sn=1003,cd=1004,Ms=1005,bn=1006,No=1007,Ai=1008,Ln=1009,qu=1010,Yu=1011,ts=1012,wc=1013,Li=1014,Tn=1015,ps=1016,Rc=1017,Cc=1018,es=1020,Zu=35902,Ju=35899,Ku=1021,ju=1022,xn=1023,ns=1026,is=1027,Pc=1028,Lc=1029,Qu=1030,Dc=1031,Ic=1033,no=33776,io=33777,ro=33778,so=33779,Ha=35840,Va=35841,ka=35842,Ga=35843,Wa=36196,Xa=37492,$a=37496,qa=37808,Ya=37809,Za=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,tc=37815,ec=37816,nc=37817,ic=37818,rc=37819,sc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,hc=36284,fc=36285,dc=36286,ld=3200,ud=3201,th=0,hd=1,Qn="",je="srgb",xr="srgb-linear",po="linear",re="srgb",Hi=7680,pl=519,fd=512,dd=513,pd=514,eh=515,md=516,gd=517,_d=518,vd=519,pc=35044,ml="300 es",An=2e3,mo=2001;class Er{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const Yr=Math.PI/180,rs=180/Math.PI;function Rn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function qt(n,t,e){return Math.max(t,Math.min(e,n))}function Uc(n,t){return(n%t+t)%t}function xd(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Md(n,t,e){return n!==t?(e-n)/(t-n):0}function Zr(n,t,e){return(1-e)*n+e*t}function yd(n,t,e,i){return Zr(n,t,1-Math.exp(-e*i))}function Sd(n,t=1){return t-Math.abs(Uc(n,t*2)-t)}function Ed(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Td(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ad(n,t){return n+Math.random()*(t-n)}function wd(n){return n*(.5-Math.random())}function Rd(n){n!==void 0&&(gl=n);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cd(n){return n*Yr}function Pd(n){return n*rs}function Ld(n){return(n&n-1)===0&&n!==0}function Dd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Id(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ud(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),f=s((t-i)/2),p=o((t-i)/2),d=s((i-t)/2),_=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*f,l*p,a*c);break;case"YZY":n.set(l*p,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*p,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const _l={DEG2RAD:Yr,RAD2DEG:rs,generateUUID:Rn,clamp:qt,euclideanModulo:Uc,mapLinear:xd,inverseLerp:Md,lerp:Zr,damp:yd,pingpong:Sd,smoothstep:Ed,smootherstep:bd,randInt:Td,randFloat:Ad,randFloatSpread:wd,seededRandom:Rd,degToRad:Cd,radToDeg:Pd,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Id,setQuaternionFromProperEuler:Ud,normalize:ne,denormalize:vn};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class br{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const p=s[o+0],d=s[o+1],_=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=_,t[e+3]=g;return}if(f!==g||l!==p||c!==d||u!==_){let m=1-a;const h=l*p+c*d+u*_+f*g,E=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const A=Math.sqrt(M),w=Math.atan2(A,h*E);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const v=a*E;if(l=l*m+p*v,c=c*m+d*v,u=u*m+_*v,f=f*m+g*v,m===1-a){const A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],p=s[o+1],d=s[o+2],_=s[o+3];return t[e]=a*_+u*f+l*d-c*p,t[e+1]=l*_+u*p+c*f-a*d,t[e+2]=c*_+u*d+a*p-l*f,t[e+3]=u*_-a*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),p=l(i/2),d=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*d*_,this._y=c*d*f-p*u*_,this._z=c*u*_+p*d*f,this._w=c*u*f-p*d*_;break;case"YXZ":this._x=p*u*f+c*d*_,this._y=c*d*f-p*u*_,this._z=c*u*_-p*d*f,this._w=c*u*f+p*d*_;break;case"ZXY":this._x=p*u*f-c*d*_,this._y=c*d*f+p*u*_,this._z=c*u*_+p*d*f,this._w=c*u*f-p*d*_;break;case"ZYX":this._x=p*u*f-c*d*_,this._y=c*d*f+p*u*_,this._z=c*u*_-p*d*f,this._w=c*u*f+p*d*_;break;case"YZX":this._x=p*u*f+c*d*_,this._y=c*d*f+p*u*_,this._z=c*u*_-p*d*f,this._w=c*u*f-p*d*_;break;case"XZY":this._x=p*u*f-c*d*_,this._y=c*d*f-p*u*_,this._z=c*u*_+p*d*f,this._w=c*u*f+p*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=i+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fo=new N,vl=new br;class Wt{constructor(t,e,i,r,s,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],d=i[5],_=i[8],g=r[0],m=r[3],h=r[6],E=r[1],M=r[4],v=r[7],A=r[2],w=r[5],y=r[8];return s[0]=o*g+a*E+l*A,s[3]=o*m+a*M+l*w,s[6]=o*h+a*v+l*y,s[1]=c*g+u*E+f*A,s[4]=c*m+u*M+f*w,s[7]=c*h+u*v+f*y,s[2]=p*g+d*E+_*A,s[5]=p*m+d*M+_*w,s[8]=p*h+d*v+_*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*s,d=c*s-o*l,_=e*f+i*p+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=f*g,t[1]=(r*c-u*i)*g,t[2]=(a*i-r*o)*g,t[3]=p*g,t[4]=(u*e-r*l)*g,t[5]=(r*s-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oo=new Wt;function nh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nd(){const n=go("canvas");return n.style.display="block",n}const xl={};function ss(n){n in xl||(xl[n]=!0,console.warn(n))}function Fd(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Ml=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){const n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qn?po:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:t,whitePoint:i,transfer:po,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}const te=Od();function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vi;class Bd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vi===void 0&&(Vi=go("canvas")),Vi.width=t.width,Vi.height=t.height;const r=Vi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Vi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=go("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wn(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wn(e[i]/255)*255):e[i]=Wn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zd=0;class Nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bo(r[o].image)):s.push(Bo(r[o]))}else s=Bo(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Bo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hd=0;const zo=new N;class Oe extends Er{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=Ti,r=Ti,s=bn,o=Ai,a=xn,l=Ln,c=Oe.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Rn(),this.name="",this.source=new Nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zo).x}get height(){return this.source.getSize(zo).y}get depth(){return this.source.getSize(zo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ba:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ba:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=$u;Oe.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,i=0,r=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],_=l[9],g=l[2],m=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(d+1)/2,A=(h+1)/2,w=(u+p)/4,y=(f+g)/4,D=(_+m)/4;return M>v&&M>A?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=w/i,s=y/i):v>A?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=D/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=y/s,r=D/s),this.set(i,r,s,e),this}let E=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(p-u)*(p-u));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(f-g)/E,this.z=(p-u)/E,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vd extends Er{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new Oe(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Nc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Vd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class ih extends Oe{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends Oe{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(s,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ys.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(t.matrixWorld),this.union(ys)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Ss.subVectors(this.max,Dr),ki.subVectors(t.a,Dr),Gi.subVectors(t.b,Dr),Wi.subVectors(t.c,Dr),$n.subVectors(Gi,ki),qn.subVectors(Wi,Gi),di.subVectors(ki,Wi);let e=[0,-$n.z,$n.y,0,-qn.z,qn.y,0,-di.z,di.y,$n.z,0,-$n.x,qn.z,0,-qn.x,di.z,0,-di.x,-$n.y,$n.x,0,-qn.y,qn.x,0,-di.y,di.x,0];return!Ho(e,ki,Gi,Wi,Ss)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,ki,Gi,Wi,Ss))?!1:(Es.crossVectors($n,qn),e=[Es.x,Es.y,Es.z],Ho(e,ki,Gi,Wi,Ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Fn=[new N,new N,new N,new N,new N,new N,new N,new N],pn=new N,ys=new Ni,ki=new N,Gi=new N,Wi=new N,$n=new N,qn=new N,di=new N,Dr=new N,Ss=new N,Es=new N,pi=new N;function Ho(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){pi.fromArray(n,s);const a=r.x*Math.abs(pi.x)+r.y*Math.abs(pi.y)+r.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),u=i.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Gd=new Ni,Ir=new N,Vo=new N;class Tr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Gd.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);const e=Ir.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ir,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Vo)),this.expandByPoint(Ir.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const On=new N,ko=new N,bs=new N,Yn=new N,Go=new N,Ts=new N,Wo=new N;class rh{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ko.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(ko);const s=t.distanceTo(e)*.5,o=-this.direction.dot(bs),a=Yn.dot(this.direction),l=-Yn.dot(bs),c=Yn.lengthSq(),u=Math.abs(1-o*o);let f,p,d,_;if(u>0)if(f=o*l-a,p=o*a-l,_=s*u,f>=0)if(p>=-_)if(p<=_){const g=1/u;f*=g,p*=g,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-_?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=_?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ko).addScaledVector(bs,p),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);const i=On.dot(this.direction),r=On.dot(On)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),u>=0?(s=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,i,r,s){Go.subVectors(e,t),Ts.subVectors(i,t),Wo.crossVectors(Go,Ts);let o=this.direction.dot(Wo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);const l=a*this.direction.dot(Ts.crossVectors(Yn,Ts));if(l<0)return null;const c=a*this.direction.dot(Go.cross(Yn));if(c<0||l+c>o)return null;const u=-a*Yn.dot(Wo);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,r,s,o,a,l,c,u,f,p,d,_,g,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,f,p,d,_,g,m)}set(t,e,i,r,s,o,a,l,c,u,f,p,d,_,g,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=_,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Xi.setFromMatrixColumn(t,0).length(),s=1/Xi.setFromMatrixColumn(t,1).length(),o=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const p=o*u,d=o*f,_=a*u,g=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+_*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=_+d*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*u,d=l*f,_=c*u,g=c*f;e[0]=p+g*a,e[4]=_*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-_,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*u,d=l*f,_=c*u,g=c*f;e[0]=p-g*a,e[4]=-o*f,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*u,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*u,d=o*f,_=a*u,g=a*f;e[0]=l*u,e[4]=_*c-d,e[8]=p*c+g,e[1]=l*f,e[5]=g*c+p,e[9]=d*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,d=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=g-p*f,e[8]=_*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+_,e[10]=p-g*f}else if(t.order==="XZY"){const p=o*l,d=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+g,e[5]=o*u,e[9]=d*f-_,e[2]=_*f-d,e[6]=a*u,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,Xd)}lookAt(t,e,i){const r=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Zn.crossVectors(i,Je),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Zn.crossVectors(i,Je)),Zn.normalize(),As.crossVectors(Je,Zn),r[0]=Zn.x,r[4]=As.x,r[8]=Je.x,r[1]=Zn.y,r[5]=As.y,r[9]=Je.y,r[2]=Zn.z,r[6]=As.z,r[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],d=i[13],_=i[2],g=i[6],m=i[10],h=i[14],E=i[3],M=i[7],v=i[11],A=i[15],w=r[0],y=r[4],D=r[8],b=r[12],S=r[1],P=r[5],O=r[9],V=r[13],Y=r[2],X=r[6],Z=r[10],Q=r[14],k=r[3],nt=r[7],_t=r[11],vt=r[15];return s[0]=o*w+a*S+l*Y+c*k,s[4]=o*y+a*P+l*X+c*nt,s[8]=o*D+a*O+l*Z+c*_t,s[12]=o*b+a*V+l*Q+c*vt,s[1]=u*w+f*S+p*Y+d*k,s[5]=u*y+f*P+p*X+d*nt,s[9]=u*D+f*O+p*Z+d*_t,s[13]=u*b+f*V+p*Q+d*vt,s[2]=_*w+g*S+m*Y+h*k,s[6]=_*y+g*P+m*X+h*nt,s[10]=_*D+g*O+m*Z+h*_t,s[14]=_*b+g*V+m*Q+h*vt,s[3]=E*w+M*S+v*Y+A*k,s[7]=E*y+M*P+v*X+A*nt,s[11]=E*D+M*O+v*Z+A*_t,s[15]=E*b+M*V+v*Q+A*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],d=t[14],_=t[3],g=t[7],m=t[11],h=t[15];return _*(+s*l*f-r*c*f-s*a*p+i*c*p+r*a*d-i*l*d)+g*(+e*l*d-e*c*p+s*o*p-r*o*d+r*c*u-s*l*u)+m*(+e*c*f-e*a*d-s*o*f+i*o*d+s*a*u-i*c*u)+h*(-r*a*u-e*l*f+e*a*p+r*o*f-i*o*p+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],d=t[11],_=t[12],g=t[13],m=t[14],h=t[15],E=f*m*c-g*p*c+g*l*d-a*m*d-f*l*h+a*p*h,M=_*p*c-u*m*c-_*l*d+o*m*d+u*l*h-o*p*h,v=u*g*c-_*f*c+_*a*d-o*g*d-u*a*h+o*f*h,A=_*f*l-u*g*l-_*a*p+o*g*p+u*a*m-o*f*m,w=e*E+i*M+r*v+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/w;return t[0]=E*y,t[1]=(g*p*s-f*m*s-g*r*d+i*m*d+f*r*h-i*p*h)*y,t[2]=(a*m*s-g*l*s+g*r*c-i*m*c-a*r*h+i*l*h)*y,t[3]=(f*l*s-a*p*s-f*r*c+i*p*c+a*r*d-i*l*d)*y,t[4]=M*y,t[5]=(u*m*s-_*p*s+_*r*d-e*m*d-u*r*h+e*p*h)*y,t[6]=(_*l*s-o*m*s-_*r*c+e*m*c+o*r*h-e*l*h)*y,t[7]=(o*p*s-u*l*s+u*r*c-e*p*c-o*r*d+e*l*d)*y,t[8]=v*y,t[9]=(_*f*s-u*g*s-_*i*d+e*g*d+u*i*h-e*f*h)*y,t[10]=(o*g*s-_*a*s+_*i*c-e*g*c-o*i*h+e*a*h)*y,t[11]=(u*a*s-o*f*s-u*i*c+e*f*c+o*i*d-e*a*d)*y,t[12]=A*y,t[13]=(u*g*r-_*f*r+_*i*p-e*g*p-u*i*m+e*f*m)*y,t[14]=(_*a*r-o*g*r-_*i*l+e*g*l+o*i*m-e*a*m)*y,t[15]=(o*f*r-u*a*r+u*i*l-e*f*l-o*i*p+e*a*p)*y,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,p=s*c,d=s*u,_=s*f,g=o*u,m=o*f,h=a*f,E=l*c,M=l*u,v=l*f,A=i.x,w=i.y,y=i.z;return r[0]=(1-(g+h))*A,r[1]=(d+v)*A,r[2]=(_-M)*A,r[3]=0,r[4]=(d-v)*w,r[5]=(1-(p+h))*w,r[6]=(m+E)*w,r[7]=0,r[8]=(_+M)*y,r[9]=(m-E)*y,r[10]=(1-(p+g))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Xi.set(r[0],r[1],r[2]).length();const o=Xi.set(r[4],r[5],r[6]).length(),a=Xi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],mn.copy(this);const c=1/s,u=1/o,f=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,e.setFromRotationMatrix(mn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=An,l=!1){const c=this.elements,u=2*s/(e-t),f=2*s/(i-r),p=(e+t)/(e-t),d=(i+r)/(i-r);let _,g;if(l)_=s/(o-s),g=o*s/(o-s);else if(a===An)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===mo)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=An,l=!1){const c=this.elements,u=2/(e-t),f=2/(i-r),p=-(e+t)/(e-t),d=-(i+r)/(i-r);let _,g;if(l)_=1/(o-s),g=o/(o-s);else if(a===An)_=-2/(o-s),g=-(o+s)/(o-s);else if(a===mo)_=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Xi=new N,mn=new ce,Wd=new N(0,0,0),Xd=new N(1,1,1),Zn=new N,As=new N,Je=new N,Sl=new ce,El=new br;class Dn{constructor(t=0,e=0,i=0,r=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return El.setFromEuler(this),this.setFromQuaternion(El,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class sh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $d=0;const bl=new N,$i=new br,Bn=new ce,ws=new N,Ur=new N,qd=new N,Yd=new br,Tl=new N(1,0,0),Al=new N(0,1,0),wl=new N(0,0,1),Rl={type:"added"},Zd={type:"removed"},qi={type:"childadded",child:null},Xo={type:"childremoved",child:null};class Ee extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new N,e=new Dn,i=new br,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ce},normalMatrix:{value:new Wt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ws.copy(t):ws.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ur,ws,this.up):Bn.lookAt(ws,Ur,this.up),this.quaternion.setFromRotationMatrix(Bn),r&&(Bn.extractRotation(r.matrixWorld),$i.setFromRotationMatrix(Bn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zd),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ee.DEFAULT_UP=new N(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new N,zn=new N,$o=new N,Hn=new N,Yi=new N,Zi=new N,Cl=new N,qo=new N,Yo=new N,Zo=new N,Jo=new xe,Ko=new xe,jo=new xe;class fn{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),gn.subVectors(t,e),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){gn.subVectors(r,e),zn.subVectors(i,e),$o.subVectors(t,e);const o=gn.dot(gn),a=gn.dot(zn),l=gn.dot($o),c=zn.dot(zn),u=zn.dot($o),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const p=1/f,d=(c*l-a*u)*p,_=(o*u-a*l)*p;return s.set(1-d-_,_,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return Jo.setScalar(0),Ko.setScalar(0),jo.setScalar(0),Jo.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,i),jo.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Jo,s.x),o.addScaledVector(Ko,s.y),o.addScaledVector(jo,s.z),o}static isFrontFacing(t,e,i,r){return gn.subVectors(i,e),zn.subVectors(t,e),gn.cross(zn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),gn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return fn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Yi.subVectors(r,i),Zi.subVectors(s,i),qo.subVectors(t,i);const l=Yi.dot(qo),c=Zi.dot(qo);if(l<=0&&c<=0)return e.copy(i);Yo.subVectors(t,r);const u=Yi.dot(Yo),f=Zi.dot(Yo);if(u>=0&&f<=u)return e.copy(r);const p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Yi,o);Zo.subVectors(t,s);const d=Yi.dot(Zo),_=Zi.dot(Zo);if(_>=0&&d<=_)return e.copy(s);const g=d*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Zi,a);const m=u*_-d*f;if(m<=0&&f-u>=0&&d-_>=0)return Cl.subVectors(s,r),a=(f-u)/(f-u+(d-_)),e.copy(r).addScaledVector(Cl,a);const h=1/(m+g+p);return o=g*h,a=p*h,e.copy(i).addScaledVector(Yi,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Qo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=te.workingColorSpace){if(t=Uc(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Qo(o,s,t+1/3),this.g=Qo(o,s,t),this.b=Qo(o,s,t-1/3)}return te.colorSpaceToWorking(this,r),this}setStyle(t,e=je){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const i=oh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return te.workingToColorSpace(Ne.copy(this),t),Math.round(qt(Ne.r*255,0,255))*65536+Math.round(qt(Ne.g*255,0,255))*256+Math.round(qt(Ne.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ne.copy(this),e);const i=Ne.r,r=Ne.g,s=Ne.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=je){te.workingToColorSpace(Ne.copy(this),t);const e=Ne.r,i=Ne.g,r=Ne.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Rs);const i=Zr(Jn.h,Rs.h,e),r=Zr(Jn.s,Rs.s,e),s=Zr(Jn.l,Rs.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Jt;Jt.NAMES=oh;let Jd=0;class Fi extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=lr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ra,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ra&&(i.blendDst=this.blendDst),this.blendEquation!==Ei&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Xn extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new N,Cs=new mt;let Kd=0;class Xe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}}class ah extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ch extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let jd=0;const cn=new ce,ta=new Ee,Ji=new N,Ke=new Ni,Nr=new Ni,we=new N;class Ie extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?ch:ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Ke.min,Nr.min),Ke.expandByPoint(we),we.addVectors(Ke.max,Nr.max),Ke.expandByPoint(we)):(Ke.expandByPoint(Nr.min),Ke.expandByPoint(Nr.max))}Ke.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)we.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(we));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)we.fromBufferAttribute(a,c),l&&(Ji.fromBufferAttribute(t,c),we.add(Ji)),r=Math.max(r,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new N,l[D]=new N;const c=new N,u=new N,f=new N,p=new mt,d=new mt,_=new mt,g=new N,m=new N;function h(D,b,S){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),p.fromBufferAttribute(s,D),d.fromBufferAttribute(s,b),_.fromBufferAttribute(s,S),u.sub(c),f.sub(c),d.sub(p),_.sub(p);const P=1/(d.x*_.y-_.x*d.y);isFinite(P)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(P),a[D].add(g),a[b].add(g),a[S].add(g),l[D].add(m),l[b].add(m),l[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,b=E.length;D<b;++D){const S=E[D],P=S.start,O=S.count;for(let V=P,Y=P+O;V<Y;V+=3)h(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const M=new N,v=new N,A=new N,w=new N;function y(D){A.fromBufferAttribute(r,D),w.copy(A);const b=a[D];M.copy(b),M.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(w,b);const P=v.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,P)}for(let D=0,b=E.length;D<b;++D){const S=E[D],P=S.start,O=S.count;for(let V=P,Y=P+O;V<Y;V+=3)y(t.getX(V+0)),y(t.getX(V+1)),y(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,f=new N;if(t)for(let p=0,d=t.count;p<d;p+=3){const _=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u);let d=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let h=0;h<u;h++)p[_++]=c[d++]}return new Xe(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const p=c[u],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],f=s[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new ce,mi=new rh,Ps=new Tr,Ll=new N,Ls=new N,Ds=new N,Is=new N,ea=new N,Us=new N,Dl=new N,Ns=new N;class ke extends Ee{constructor(t=new Ie,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(ea.fromBufferAttribute(f,t),o?Us.addScaledVector(ea,u):Us.addScaledVector(ea.sub(e),u))}e.add(Us)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(s),mi.copy(t.ray).recast(t.near),!(Ps.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Ps,Ll)===null||mi.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(s).invert(),mi.copy(t.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=p.length;_<g;_++){const m=p[_],h=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,A=M;v<A;v+=3){const w=a.getX(v),y=a.getX(v+1),D=a.getX(v+2);r=Fs(this,h,t,i,c,u,f,w,y,D),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,h=g;m<h;m+=3){const E=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Fs(this,o,t,i,c,u,f,E,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=p.length;_<g;_++){const m=p[_],h=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,A=M;v<A;v+=3){const w=v,y=v+1,D=v+2;r=Fs(this,h,t,i,c,u,f,w,y,D),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=_,h=g;m<h;m+=3){const E=m,M=m+1,v=m+2;r=Fs(this,o,t,i,c,u,f,E,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Qd(n,t,e,i,r,s,o,a){let l;if(t.side===We?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===si,a),l===null)return null;Ns.copy(a),Ns.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ns);return c<e.near||c>e.far?null:{distance:c,point:Ns.clone(),object:n}}function Fs(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Ls),n.getVertexPosition(l,Ds),n.getVertexPosition(c,Is);const u=Qd(n,t,e,i,Ls,Ds,Is,Dl);if(u){const f=new N;fn.getBarycoord(Dl,Ls,Ds,Is,f),r&&(u.uv=fn.getInterpolatedAttribute(r,a,l,c,f,new mt)),s&&(u.uv1=fn.getInterpolatedAttribute(s,a,l,c,f,new mt)),o&&(u.normal=fn.getInterpolatedAttribute(o,a,l,c,f,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new N,materialIndex:0};fn.getNormal(Ls,Ds,Is,p.normal),u.face=p,u.barycoord=f}return u}class dn extends Ie{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let p=0,d=0;_("z","y","x",-1,-1,i,e,t,o,s,0),_("z","y","x",1,-1,i,e,-t,o,s,1),_("x","z","y",1,1,t,i,e,r,o,2),_("x","z","y",1,-1,t,i,-e,r,o,3),_("x","y","z",1,-1,t,e,i,r,s,4),_("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function _(g,m,h,E,M,v,A,w,y,D,b){const S=v/y,P=A/D,O=v/2,V=A/2,Y=w/2,X=y+1,Z=D+1;let Q=0,k=0;const nt=new N;for(let _t=0;_t<Z;_t++){const vt=_t*P-V;for(let zt=0;zt<X;zt++){const Ht=zt*S-O;nt[g]=Ht*E,nt[m]=vt*M,nt[h]=Y,c.push(nt.x,nt.y,nt.z),nt[g]=0,nt[m]=0,nt[h]=w>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(zt/y),f.push(1-_t/D),Q+=1}}for(let _t=0;_t<D;_t++)for(let vt=0;vt<y;vt++){const zt=p+vt+X*_t,Ht=p+vt+X*(_t+1),Yt=p+(vt+1)+X*(_t+1),Gt=p+(vt+1)+X*_t;l.push(zt,Ht,Gt),l.push(Ht,Yt,Gt),k+=6}a.addGroup(d,k,b),d+=k,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Mr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Ve(n){const t={};for(let e=0;e<n.length;e++){const i=Mr(n[e]);for(const r in i)t[r]=i[r]}return t}function tp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const ep={clone:Mr,merge:Ve};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class uh extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new N,Il=new mt,Ul=new mt;class hn extends uh{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Il,Ul),e.subVectors(Ul,Il)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ki=-90,ji=1;class rp extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hn(Ki,ji,t,e);r.layers=this.layers,this.add(r);const s=new hn(Ki,ji,t,e);s.layers=this.layers,this.add(s);const o=new hn(Ki,ji,t,e);o.layers=this.layers,this.add(o);const a=new hn(Ki,ji,t,e);a.layers=this.layers,this.add(a);const l=new hn(Ki,ji,t,e);l.layers=this.layers,this.add(l);const c=new hn(Ki,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class hh extends Oe{constructor(t=[],e=_r,i,r,s,o,a,l,c,u){super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sp extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new hh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dn(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:ei});s.uniforms.tEquirect.value=e;const o=new ke(r,s),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=bn),new rp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class Ge extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const op={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),h=this._getHandJoint(c,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&p>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(op)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Fc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new Fc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ap extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new N;class _o{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _o(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fh extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qi;const Fr=new N,tr=new N,er=new N,nr=new mt,Or=new mt,dh=new ce,Os=new N,Br=new N,Bs=new N,Nl=new mt,ia=new mt,Fl=new mt;class lp extends Ee{constructor(t=new fh){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cp(e,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new _o(i,3,0,!1)),Qi.setAttribute("uv",new _o(i,2,3,!1))}this.geometry=Qi,this.material=t,this.center=new mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),dh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;zs(Os.set(-.5,-.5,0),er,o,tr,r,s),zs(Br.set(.5,-.5,0),er,o,tr,r,s),zs(Bs.set(.5,.5,0),er,o,tr,r,s),Nl.set(0,0),ia.set(1,0),Fl.set(1,1);let a=t.ray.intersectTriangle(Os,Br,Bs,!1,Fr);if(a===null&&(zs(Br.set(-.5,.5,0),er,o,tr,r,s),ia.set(0,1),a=t.ray.intersectTriangle(Os,Bs,Br,!1,Fr),a===null))return;const l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:fn.getInterpolation(Fr,Os,Br,Bs,Nl,ia,Fl,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zs(n,t,e,i,r,s){nr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Or.x=s*nr.x-r*nr.y,Or.y=r*nr.x+s*nr.y):Or.copy(nr),n.copy(t),n.x+=Or.x,n.y+=Or.y,n.applyMatrix4(dh)}class up extends Oe{constructor(t=null,e=1,i=1,r,s,o,a,l,c=sn,u=sn,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ol extends Xe{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ir=new ce,Bl=new ce,Hs=[],zl=new Ni,hp=new ce,zr=new ke,Hr=new Tr;class Vr extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),zl.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),Hr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),t.ray.intersectsSphere(Hr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ir),Bl.multiplyMatrices(i,ir),zr.matrixWorld=Bl,zr.raycast(t,Hs);for(let o=0,a=Hs.length;o<a;o++){const l=Hs[o];l.instanceId=s,l.object=this,e.push(l)}Hs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new up(new Float32Array(r*this.count),r,this.count,Pc,Tn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ra=new N,fp=new N,dp=new Wt;class Mi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=ra.subVectors(i,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ra),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||dp.getNormalMatrix(t),r=this.coplanarPoint(ra).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Tr,pp=new mt(.5,.5),Vs=new N;class Oc{constructor(t=new Mi,e=new Mi,i=new Mi,r=new Mi,s=new Mi,o=new Mi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=An,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],d=s[7],_=s[8],g=s[9],m=s[10],h=s[11],E=s[12],M=s[13],v=s[14],A=s[15];if(r[0].setComponents(c-o,d-u,h-_,A-E).normalize(),r[1].setComponents(c+o,d+u,h+_,A+E).normalize(),r[2].setComponents(c+a,d+f,h+g,A+M).normalize(),r[3].setComponents(c-a,d-f,h-g,A-M).normalize(),i)r[4].setComponents(l,p,m,v).normalize(),r[5].setComponents(c-l,d-p,h-m,A-v).normalize();else if(r[4].setComponents(c-l,d-p,h-m,A-v).normalize(),e===An)r[5].setComponents(c+l,d+p,h+m,A+v).normalize();else if(e===mo)r[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=pp.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Vs.x=r.normal.x>0?t.max.x:t.min.x,Vs.y=r.normal.y>0?t.max.y:t.min.y,Vs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ph extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const vo=new N,xo=new N,Hl=new ce,kr=new rh,ks=new Tr,sa=new N,Vl=new N;class mp extends Ee{constructor(t=new Ie,e=new ph){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)vo.fromBufferAttribute(e,r-1),xo.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=vo.distanceTo(xo);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(r),ks.radius+=s,t.ray.intersectsSphere(ks)===!1)return;Hl.copy(r).invert(),kr.copy(t.ray).applyMatrix4(Hl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=c){const h=u.getX(g),E=u.getX(g+1),M=Gs(this,t,kr,l,h,E,g);M&&e.push(M)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(d),h=Gs(this,t,kr,l,g,m,_-1);h&&e.push(h)}}else{const d=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=c){const h=Gs(this,t,kr,l,g,g+1,g);h&&e.push(h)}if(this.isLineLoop){const g=Gs(this,t,kr,l,_-1,d,_-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Gs(n,t,e,i,r,s,o){const a=n.geometry.attributes.position;if(vo.fromBufferAttribute(a,r),xo.fromBufferAttribute(a,s),e.distanceSqToSegment(vo,xo,sa,Vl)>i)return;sa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(sa);if(!(c<t.near||c>t.far))return{distance:c,point:Vl.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class mh extends Oe{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends Oe{constructor(t,e,i=Li,r,s,o,a=sn,l=sn,c,u=ns,f=1){if(u!==ns&&u!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _h extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Cn extends Ie{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],p=[],d=[];let _=0;const g=[],m=i/2;let h=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(d,2));function E(){const v=new N,A=new N;let w=0;const y=(e-t)/i;for(let D=0;D<=s;D++){const b=[],S=D/s,P=S*(e-t)+t;for(let O=0;O<=r;O++){const V=O/r,Y=V*l+a,X=Math.sin(Y),Z=Math.cos(Y);A.x=P*X,A.y=-S*i+m,A.z=P*Z,f.push(A.x,A.y,A.z),v.set(X,y,Z).normalize(),p.push(v.x,v.y,v.z),d.push(V,1-S),b.push(_++)}g.push(b)}for(let D=0;D<r;D++)for(let b=0;b<s;b++){const S=g[b][D],P=g[b+1][D],O=g[b+1][D+1],V=g[b][D+1];(t>0||b!==0)&&(u.push(S,P,V),w+=3),(e>0||b!==s-1)&&(u.push(P,O,V),w+=3)}c.addGroup(h,w,0),h+=w}function M(v){const A=_,w=new mt,y=new N;let D=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,m*S,0),p.push(0,S,0),d.push(.5,.5),_++;const P=_;for(let O=0;O<=r;O++){const Y=O/r*l+a,X=Math.cos(Y),Z=Math.sin(Y);y.x=b*Z,y.y=m*S,y.z=b*X,f.push(y.x,y.y,y.z),p.push(0,S,0),w.x=X*.5+.5,w.y=Z*.5*S+.5,d.push(w.x,w.y),_++}for(let O=0;O<r;O++){const V=A+O,Y=P+O;v===!0?u.push(Y,Y+1,V):u.push(Y+1,Y,V),D+=3}c.addGroup(h,D,v===!0?1:2),h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ao extends Cn{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ao(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ms extends Ie{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(s.slice(),3)),this.setAttribute("uv",new he(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const M=new N,v=new N,A=new N;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],v),d(e[w+2],A),l(M,v,A,E)}function l(E,M,v,A){const w=A+1,y=[];for(let D=0;D<=w;D++){y[D]=[];const b=E.clone().lerp(v,D/w),S=M.clone().lerp(v,D/w),P=w-D;for(let O=0;O<=P;O++)O===0&&D===w?y[D][O]=b:y[D][O]=b.clone().lerp(S,O/P)}for(let D=0;D<w;D++)for(let b=0;b<2*(w-D)-1;b++){const S=Math.floor(b/2);b%2===0?(p(y[D][S+1]),p(y[D+1][S]),p(y[D][S])):(p(y[D][S+1]),p(y[D+1][S+1]),p(y[D+1][S]))}}function c(E){const M=new N;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(E),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const E=new N;for(let M=0;M<s.length;M+=3){E.x=s[M+0],E.y=s[M+1],E.z=s[M+2];const v=m(E)/2/Math.PI+.5,A=h(E)/Math.PI+.5;o.push(v,1-A)}_(),f()}function f(){for(let E=0;E<o.length;E+=6){const M=o[E+0],v=o[E+2],A=o[E+4],w=Math.max(M,v,A),y=Math.min(M,v,A);w>.9&&y<.1&&(M<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),A<.2&&(o[E+4]+=1))}}function p(E){s.push(E.x,E.y,E.z)}function d(E,M){const v=E*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function _(){const E=new N,M=new N,v=new N,A=new N,w=new mt,y=new mt,D=new mt;for(let b=0,S=0;b<s.length;b+=9,S+=6){E.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),w.set(o[S+0],o[S+1]),y.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),A.copy(E).add(M).add(v).divideScalar(3);const P=m(A);g(w,S+0,E,P),g(y,S+2,M,P),g(D,S+4,v,P)}}function g(E,M,v,A){A<0&&E.x===1&&(o[M]=E.x-1),v.x===0&&v.z===0&&(o[M]=A/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function h(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.vertices,t.indices,t.radius,t.details)}}class wo extends ms{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wo(t.radius,t.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],p=i[r+1]-u,d=(o-u)/p;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new mt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new N,r=[],s=[],o=[],a=new N,l=new ce;for(let d=0;d<=t;d++){const _=d/t;r[d]=this.getTangentAt(_,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(qt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(qt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],d*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bc extends Un{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gp extends Bc{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,d*=u,r(o,a,p,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const Ws=new N,oa=new zc,aa=new zc,ca=new zc;class _p extends Un{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new N){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ws.subVectors(r[0],r[1]).add(r[0]),c=Ws);const f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ws.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ws),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),oa.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,_,g,m),aa.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,_,g,m),ca.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),aa.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),ca.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return i.set(oa.calc(l),aa.calc(l),ca.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function vp(n,t){const e=1-n;return e*e*t}function xp(n,t){return 2*(1-n)*n*t}function Mp(n,t){return n*n*t}function Jr(n,t,e,i){return vp(n,t)+xp(n,e)+Mp(n,i)}function yp(n,t){const e=1-n;return e*e*e*t}function Sp(n,t){const e=1-n;return 3*e*e*n*t}function Ep(n,t){return 3*(1-n)*n*n*t}function bp(n,t){return n*n*n*t}function Kr(n,t,e,i,r){return yp(n,t)+Sp(n,e)+Ep(n,i)+bp(n,r)}class vh extends Un{constructor(t=new mt,e=new mt,i=new mt,r=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new mt){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,r.x,s.x,o.x,a.x),Kr(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tp extends Un{constructor(t=new N,e=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new N){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,r.x,s.x,o.x,a.x),Kr(t,r.y,s.y,o.y,a.y),Kr(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xh extends Un{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ap extends Un{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends Un{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Jr(t,r.x,s.x,o.x),Jr(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends Un{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Jr(t,r.x,s.x,o.x),Jr(t,r.y,s.y,o.y),Jr(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(kl(a,l.x,c.x,u.x,f.x),kl(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new mt().fromArray(r))}return this}}var mc=Object.freeze({__proto__:null,ArcCurve:gp,CatmullRomCurve3:_p,CubicBezierCurve:vh,CubicBezierCurve3:Tp,EllipseCurve:Bc,LineCurve:xh,LineCurve3:Ap,QuadraticBezierCurve:Mh,QuadraticBezierCurve3:wp,SplineCurve:yh});class Rp extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new mc[r.type]().fromJSON(r))}return this}}class Gl extends Rp{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new xh(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new Mh(this.currentPoint.clone(),new mt(t,e),new mt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new vh(this.currentPoint.clone(),new mt(t,e),new mt(i,r),new mt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new yh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){const c=new Bc(t,e,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ro extends Gl{constructor(t){super(t),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Gl().fromJSON(r))}return this}}function Cp(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Sh(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Up(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let p=e;p<r;p+=e){const d=n[p],_=n[p+1];d<a&&(a=d),_<l&&(l=_),d>u&&(u=d),_>f&&(f=_)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return os(s,o,e,a,l,c,0),o}function Sh(n,t,e,i,r){let s;if(r===Xp(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Wl(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Wl(o/i|0,n[o],n[o+1],s);return s&&yr(s,s.next)&&(cs(s),s=s.next),s}function Ii(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(yr(e,e.next)||ge(e.prev,e,e.next)===0)){if(cs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function os(n,t,e,i,r,s,o){if(!n)return;!o&&s&&zp(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Lp(n,i,r,s):Pp(n)){t.push(l.i,n.i,c.i),cs(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Dp(Ii(n),t),os(n,t,e,i,r,s,2)):o===2&&Ip(n,t,e,i,r,s):os(Ii(n),t,e,i,r,s,1);break}}}function Pp(n){const t=n.prev,e=n,i=n.next;if(ge(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),p=Math.max(r,s,o),d=Math.max(a,l,c);let _=i.next;for(;_!==t;){if(_.x>=u&&_.x<=p&&_.y>=f&&_.y<=d&&Xr(r,a,s,l,o,c,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Lp(n,t,e,i){const r=n.prev,s=n,o=n.next;if(ge(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,p=o.y,d=Math.min(a,l,c),_=Math.min(u,f,p),g=Math.max(a,l,c),m=Math.max(u,f,p),h=gc(d,_,t,e,i),E=gc(g,m,t,e,i);let M=n.prevZ,v=n.nextZ;for(;M&&M.z>=h&&v&&v.z<=E;){if(M.x>=d&&M.x<=g&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&Xr(a,u,l,f,c,p,M.x,M.y)&&ge(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==r&&v!==o&&Xr(a,u,l,f,c,p,v.x,v.y)&&ge(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=h;){if(M.x>=d&&M.x<=g&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&Xr(a,u,l,f,c,p,M.x,M.y)&&ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=E;){if(v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==r&&v!==o&&Xr(a,u,l,f,c,p,v.x,v.y)&&ge(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dp(n,t){let e=n;do{const i=e.prev,r=e.next.next;!yr(i,r)&&bh(i,e,e.next,r)&&as(i,r)&&as(r,i)&&(t.push(i.i,e.i,r.i),cs(e),cs(e.next),e=n=r),e=e.next}while(e!==n);return Ii(e)}function Ip(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kp(o,a)){let l=Th(o,a);o=Ii(o,o.next),l=Ii(l,l.next),os(o,t,e,i,r,s,0),os(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Up(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Sh(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Vp(c))}r.sort(Np);for(let s=0;s<r.length;s++)e=Fp(r[s],e);return e}function Np(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Fp(n,t){const e=Op(n,t);if(!e)return t;const i=Th(e,n);return Ii(i,i.next),Ii(e,e.next)}function Op(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(yr(n,e))return e;do{if(yr(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Eh(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){const f=Math.abs(r-e.y)/(i-e.x);as(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Bp(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Bp(n,t){return ge(n.prev,n,t.prev)<0&&ge(t.next,n,n.next)<0}function zp(n,t,e,i){let r=n;do r.z===0&&(r.z=gc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Hp(r)}function Hp(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function gc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Vp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Eh(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Xr(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Eh(n,t,e,i,r,s,o,a)}function kp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Gp(n,t)&&(as(n,t)&&as(t,n)&&Wp(n,t)&&(ge(n.prev,n,t.prev)||ge(n,t.prev,t))||yr(n,t)&&ge(n.prev,n,n.next)>0&&ge(t.prev,t,t.next)>0)}function ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function yr(n,t){return n.x===t.x&&n.y===t.y}function bh(n,t,e,i){const r=$s(ge(n,t,e)),s=$s(ge(n,t,i)),o=$s(ge(e,i,n)),a=$s(ge(e,i,t));return!!(r!==s&&o!==a||r===0&&Xs(n,e,t)||s===0&&Xs(n,i,t)||o===0&&Xs(e,n,i)||a===0&&Xs(e,t,i))}function Xs(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $s(n){return n>0?1:n<0?-1:0}function Gp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function as(n,t){return ge(n.prev,n,n.next)<0?ge(n,t,n.next)>=0&&ge(n,n.prev,t)>=0:ge(n,t,n.prev)<0||ge(n,n.next,t)<0}function Wp(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Th(n,t){const e=_c(n.i,n.x,n.y),i=_c(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Wl(n,t,e,i){const r=_c(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function cs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _c(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class $p{static triangulate(t,e,i=2){return Cp(t,e,i)}}class Gn{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Gn.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Xl(t),$l(i,t);let o=t.length;e.forEach(Xl);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,$l(i,e[l]);const a=$p.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Xl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $l(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Hc extends Ie{constructor(t=new Ro([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const h=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:qp;let M,v=!1,A,w,y,D;h&&(M=h.getSpacedPoints(u),v=!0,p=!1,A=h.computeFrenetFrames(u,!1),w=new N,y=new N,D=new N),p||(m=0,d=0,_=0,g=0);const b=a.extractPoints(c);let S=b.shape;const P=b.holes;if(!Gn.isClockWise(S)){S=S.reverse();for(let at=0,tt=P.length;at<tt;at++){const K=P[at];Gn.isClockWise(K)&&(P[at]=K.reverse())}}function V(at){const K=10000000000000001e-36;let j=at[0];for(let F=1;F<=at.length;F++){const G=F%at.length,et=at[G],Ut=et.x-j.x,Lt=et.y-j.y,C=Ut*Ut+Lt*Lt,x=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(j.x),Math.abs(j.y)),R=K*x*x;if(C<=R){at.splice(G,1),F--;continue}j=et}}V(S),P.forEach(V);const Y=P.length,X=S;for(let at=0;at<Y;at++){const tt=P[at];S=S.concat(tt)}function Z(at,tt,K){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(tt,K)}const Q=S.length;function k(at,tt,K){let j,F,G;const et=at.x-tt.x,Ut=at.y-tt.y,Lt=K.x-at.x,C=K.y-at.y,x=et*et+Ut*Ut,R=et*C-Ut*Lt;if(Math.abs(R)>Number.EPSILON){const U=Math.sqrt(x),W=Math.sqrt(Lt*Lt+C*C),H=tt.x-Ut/U,ut=tt.y+et/U,lt=K.x-C/W,St=K.y+Lt/W,gt=((lt-H)*C-(St-ut)*Lt)/(et*C-Ut*Lt);j=H+et*gt-at.x,F=ut+Ut*gt-at.y;const it=j*j+F*F;if(it<=2)return new mt(j,F);G=Math.sqrt(it/2)}else{let U=!1;et>Number.EPSILON?Lt>Number.EPSILON&&(U=!0):et<-Number.EPSILON?Lt<-Number.EPSILON&&(U=!0):Math.sign(Ut)===Math.sign(C)&&(U=!0),U?(j=-Ut,F=et,G=Math.sqrt(x)):(j=et,F=Ut,G=Math.sqrt(x/2))}return new mt(j/G,F/G)}const nt=[];for(let at=0,tt=X.length,K=tt-1,j=at+1;at<tt;at++,K++,j++)K===tt&&(K=0),j===tt&&(j=0),nt[at]=k(X[at],X[K],X[j]);const _t=[];let vt,zt=nt.concat();for(let at=0,tt=Y;at<tt;at++){const K=P[at];vt=[];for(let j=0,F=K.length,G=F-1,et=j+1;j<F;j++,G++,et++)G===F&&(G=0),et===F&&(et=0),vt[j]=k(K[j],K[G],K[et]);_t.push(vt),zt=zt.concat(vt)}let Ht;if(m===0)Ht=Gn.triangulateShape(X,P);else{const at=[],tt=[];for(let K=0;K<m;K++){const j=K/m,F=d*Math.cos(j*Math.PI/2),G=_*Math.sin(j*Math.PI/2)+g;for(let et=0,Ut=X.length;et<Ut;et++){const Lt=Z(X[et],nt[et],G);wt(Lt.x,Lt.y,-F),j===0&&at.push(Lt)}for(let et=0,Ut=Y;et<Ut;et++){const Lt=P[et];vt=_t[et];const C=[];for(let x=0,R=Lt.length;x<R;x++){const U=Z(Lt[x],vt[x],G);wt(U.x,U.y,-F),j===0&&C.push(U)}j===0&&tt.push(C)}}Ht=Gn.triangulateShape(at,tt)}const Yt=Ht.length,Gt=_+g;for(let at=0;at<Q;at++){const tt=p?Z(S[at],zt[at],Gt):S[at];v?(y.copy(A.normals[0]).multiplyScalar(tt.x),w.copy(A.binormals[0]).multiplyScalar(tt.y),D.copy(M[0]).add(y).add(w),wt(D.x,D.y,D.z)):wt(tt.x,tt.y,0)}for(let at=1;at<=u;at++)for(let tt=0;tt<Q;tt++){const K=p?Z(S[tt],zt[tt],Gt):S[tt];v?(y.copy(A.normals[at]).multiplyScalar(K.x),w.copy(A.binormals[at]).multiplyScalar(K.y),D.copy(M[at]).add(y).add(w),wt(D.x,D.y,D.z)):wt(K.x,K.y,f/u*at)}for(let at=m-1;at>=0;at--){const tt=at/m,K=d*Math.cos(tt*Math.PI/2),j=_*Math.sin(tt*Math.PI/2)+g;for(let F=0,G=X.length;F<G;F++){const et=Z(X[F],nt[F],j);wt(et.x,et.y,f+K)}for(let F=0,G=P.length;F<G;F++){const et=P[F];vt=_t[F];for(let Ut=0,Lt=et.length;Ut<Lt;Ut++){const C=Z(et[Ut],vt[Ut],j);v?wt(C.x,C.y+M[u-1].y,M[u-1].x+K):wt(C.x,C.y,f+K)}}}J(),st();function J(){const at=r.length/3;if(p){let tt=0,K=Q*tt;for(let j=0;j<Yt;j++){const F=Ht[j];Tt(F[2]+K,F[1]+K,F[0]+K)}tt=u+m*2,K=Q*tt;for(let j=0;j<Yt;j++){const F=Ht[j];Tt(F[0]+K,F[1]+K,F[2]+K)}}else{for(let tt=0;tt<Yt;tt++){const K=Ht[tt];Tt(K[2],K[1],K[0])}for(let tt=0;tt<Yt;tt++){const K=Ht[tt];Tt(K[0]+Q*u,K[1]+Q*u,K[2]+Q*u)}}i.addGroup(at,r.length/3-at,0)}function st(){const at=r.length/3;let tt=0;Mt(X,tt),tt+=X.length;for(let K=0,j=P.length;K<j;K++){const F=P[K];Mt(F,tt),tt+=F.length}i.addGroup(at,r.length/3-at,1)}function Mt(at,tt){let K=at.length;for(;--K>=0;){const j=K;let F=K-1;F<0&&(F=at.length-1);for(let G=0,et=u+m*2;G<et;G++){const Ut=Q*G,Lt=Q*(G+1),C=tt+j+Ut,x=tt+F+Ut,R=tt+F+Lt,U=tt+j+Lt;Ot(C,x,R,U)}}}function wt(at,tt,K){l.push(at),l.push(tt),l.push(K)}function Tt(at,tt,K){Zt(at),Zt(tt),Zt(K);const j=r.length/3,F=E.generateTopUV(i,r,j-3,j-2,j-1);L(F[0]),L(F[1]),L(F[2])}function Ot(at,tt,K,j){Zt(at),Zt(tt),Zt(j),Zt(tt),Zt(K),Zt(j);const F=r.length/3,G=E.generateSideWallUV(i,r,F-6,F-3,F-2,F-1);L(G[0]),L(G[1]),L(G[3]),L(G[1]),L(G[2]),L(G[3])}function Zt(at){r.push(l[at*3+0]),r.push(l[at*3+1]),r.push(l[at*3+2])}function L(at){s.push(at.x),s.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Yp(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new mc[r.type]().fromJSON(r)),new Hc(i,t.options)}}const qp={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new mt(s,o),new mt(a,l),new mt(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],p=t[r*3],d=t[r*3+1],_=t[r*3+2],g=t[s*3],m=t[s*3+1],h=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-f),new mt(p,1-_),new mt(g,1-h)]:[new mt(a,1-l),new mt(u,1-f),new mt(d,1-_),new mt(m,1-h)]}};function Yp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ls extends ms{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ls(t.radius,t.detail)}}class ii extends ms{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ii(t.radius,t.detail)}}class Co extends Ie{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=t/a,p=e/l,d=[],_=[],g=[],m=[];for(let h=0;h<u;h++){const E=h*p-o;for(let M=0;M<c;M++){const v=M*f-s;_.push(v,-E,0),g.push(0,0,1),m.push(M/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let E=0;E<a;E++){const M=E+c*h,v=E+c*(h+1),A=E+1+c*(h+1),w=E+1+c*h;d.push(M,v,w),d.push(v,A,w)}this.setIndex(d),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vc extends Ie{constructor(t=new Ro([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(s,3)),this.setAttribute("uv",new he(o,2));function c(u){const f=r.length/3,p=u.extractPoints(e);let d=p.shape;const _=p.holes;Gn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,h=_.length;m<h;m++){const E=_[m];Gn.isClockWise(E)===!0&&(_[m]=E.reverse())}const g=Gn.triangulateShape(d,_);for(let m=0,h=_.length;m<h;m++){const E=_[m];d=d.concat(E)}for(let m=0,h=d.length;m<h;m++){const E=d[m];r.push(E.x,E.y,0),s.push(0,0,1),o.push(E.x,E.y)}for(let m=0,h=g.length;m<h;m++){const E=g[m],M=E[0]+f,v=E[1]+f,A=E[2]+f;i.push(M,v,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Zp(e,t)}static fromJSON(t,e){const i=[];for(let r=0,s=t.shapes.length;r<s;r++){const o=e[t.shapes[r]];i.push(o)}return new Vc(i,t.curveSegments)}}function Zp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}class Oi extends Ie{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new N,p=new N,d=[],_=[],g=[],m=[];for(let h=0;h<=i;h++){const E=[],M=h/i;let v=0;h===0&&o===0?v=.5/e:h===i&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const w=A/e;f.x=-t*Math.cos(r+w*s)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(r+w*s)*Math.sin(o+M*a),_.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),m.push(w+v,1-M),E.push(c++)}u.push(E)}for(let h=0;h<i;h++)for(let E=0;E<e;E++){const M=u[h][E+1],v=u[h][E],A=u[h+1][E],w=u[h+1][E+1];(h!==0||o>0)&&d.push(M,v,w),(h!==i-1||l<Math.PI)&&d.push(v,A,w)}this.setIndex(d),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wn extends Ie{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new N,f=new N,p=new N;for(let d=0;d<=i;d++)for(let _=0;_<=r;_++){const g=_/r*s,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(_/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let _=1;_<=r;_++){const g=(r+1)*d+_-1,m=(r+1)*(d-1)+_-1,h=(r+1)*(d-1)+_,E=(r+1)*d+_;o.push(g,m,E),o.push(m,h,E)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class us extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jp extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kp extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ah extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jp extends Ah{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const la=new ce,ql=new N,Yl=new N;class Qp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oc,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),la.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(la)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wh extends uh{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tm extends Qp{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ua extends Ah{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new tm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class em extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Zl(n,t,e,i){const r=nm(i);switch(e){case Ku:return n*t;case Pc:return n*t/r.components*r.byteLength;case Lc:return n*t/r.components*r.byteLength;case Qu:return n*t*2/r.components*r.byteLength;case Dc:return n*t*2/r.components*r.byteLength;case ju:return n*t*3/r.components*r.byteLength;case xn:return n*t*4/r.components*r.byteLength;case Ic:return n*t*4/r.components*r.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ro:case so:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Va:case Ga:return Math.max(n,16)*Math.max(t,8)/4;case Ha:case ka:return Math.max(n,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ac:case cc:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(n){switch(n){case Ln:case qu:return{byteLength:1,components:1};case ts:case Yu:case ps:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case Li:case wc:case Tn:return{byteLength:4,components:1};case Zu:case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);function Rh(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function im(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,_)=>d.start-_.start);let p=0;for(let d=1;d<f.length;d++){const _=f[p],g=f[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,f[p]=g)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){const g=f[d];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,n0=`struct PhysicalMaterial {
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
}`,i0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:rm,alphahash_pars_fragment:sm,alphamap_fragment:om,alphamap_pars_fragment:am,alphatest_fragment:cm,alphatest_pars_fragment:lm,aomap_fragment:um,aomap_pars_fragment:hm,batching_pars_vertex:fm,batching_vertex:dm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:_m,bumpmap_pars_fragment:vm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Sm,color_fragment:Em,color_pars_fragment:bm,color_pars_vertex:Tm,color_vertex:Am,common:wm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Pm,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Im,colorspace_fragment:Um,colorspace_pars_fragment:Nm,envmap_fragment:Fm,envmap_common_pars_fragment:Om,envmap_pars_fragment:Bm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Jm,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:km,fog_fragment:Gm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:$m,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Km,lights_toon_pars_fragment:jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:r0,lights_fragment_end:s0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:l0,map_fragment:u0,map_pars_fragment:h0,map_particle_fragment:f0,map_particle_pars_fragment:d0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:_0,morphnormal_vertex:v0,morphtarget_pars_vertex:x0,morphtarget_vertex:M0,normal_fragment_begin:y0,normal_fragment_maps:S0,normal_pars_fragment:E0,normal_pars_vertex:b0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:P0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:I0,project_vertex:U0,dithering_fragment:N0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:H0,shadowmap_vertex:V0,shadowmask_pars_fragment:k0,skinbase_vertex:G0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:$0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:K0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ng,background_vert:ig,background_frag:rg,backgroundCube_vert:sg,backgroundCube_frag:og,cube_vert:ag,cube_frag:cg,depth_vert:lg,depth_frag:ug,distanceRGBA_vert:hg,distanceRGBA_frag:fg,equirect_vert:dg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:xg,meshlambert_frag:Mg,meshmatcap_vert:yg,meshmatcap_frag:Sg,meshnormal_vert:Eg,meshnormal_frag:bg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:wg,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ig,shadow_frag:Ug,sprite_vert:Ng,sprite_frag:Fg},xt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},En={basic:{uniforms:Ve([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ve([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ve([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ve([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ve([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ve([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ve([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ve([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ve([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ve([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ve([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ve([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ve([xt.lights,xt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};En.physical={uniforms:Ve([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const qs={r:0,b:0,g:0},_i=new Dn,Og=new ce;function Bg(n,t,e,i,r,s,o){const a=new Jt(0);let l=s===!0?0:1,c,u,f=null,p=0,d=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function g(M){let v=!1;const A=_(M);A===null?h(a,l):A&&A.isColor&&(h(A,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){const A=_(v);A&&(A.isCubeTexture||A.mapping===To)?(u===void 0&&(u=new ke(new dn(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Mr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,y,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),_i.copy(v.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(_i)),u.material.toneMapped=te.getTransfer(A.colorSpace)!==re,(f!==A||p!==A.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=A,p=A.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ke(new Co(2,2),new oi({name:"BackgroundMaterial",uniforms:Mr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(A.colorSpace)!==re,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||p!==A.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=A,p=A.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,v){M.getRGB(qs,lh(n)),i.buffers.color.setClear(qs.r,qs.g,qs.b,v,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,h(a,l)},render:g,addToRenderList:m,dispose:E}}function zg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,o=!1;function a(S,P,O,V,Y){let X=!1;const Z=f(V,O,P);s!==Z&&(s=Z,c(s.object)),X=d(S,V,O,Y),X&&_(S,V,O,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(S,P,O,V),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function f(S,P,O){const V=O.wireframe===!0;let Y=i[S.id];Y===void 0&&(Y={},i[S.id]=Y);let X=Y[P.id];X===void 0&&(X={},Y[P.id]=X);let Z=X[V];return Z===void 0&&(Z=p(l()),X[V]=Z),Z}function p(S){const P=[],O=[],V=[];for(let Y=0;Y<e;Y++)P[Y]=0,O[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,P,O,V){const Y=s.attributes,X=P.attributes;let Z=0;const Q=O.getAttributes();for(const k in Q)if(Q[k].location>=0){const _t=Y[k];let vt=X[k];if(vt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),_t===void 0||_t.attribute!==vt||vt&&_t.data!==vt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==V}function _(S,P,O,V){const Y={},X=P.attributes;let Z=0;const Q=O.getAttributes();for(const k in Q)if(Q[k].location>=0){let _t=X[k];_t===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const vt={};vt.attribute=_t,_t&&_t.data&&(vt.data=_t.data),Y[k]=vt,Z++}s.attributes=Y,s.attributesNum=Z,s.index=V}function g(){const S=s.newAttributes;for(let P=0,O=S.length;P<O;P++)S[P]=0}function m(S){h(S,0)}function h(S,P){const O=s.newAttributes,V=s.enabledAttributes,Y=s.attributeDivisors;O[S]=1,V[S]===0&&(n.enableVertexAttribArray(S),V[S]=1),Y[S]!==P&&(n.vertexAttribDivisor(S,P),Y[S]=P)}function E(){const S=s.newAttributes,P=s.enabledAttributes;for(let O=0,V=P.length;O<V;O++)P[O]!==S[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function M(S,P,O,V,Y,X,Z){Z===!0?n.vertexAttribIPointer(S,P,O,Y,X):n.vertexAttribPointer(S,P,O,V,Y,X)}function v(S,P,O,V){g();const Y=V.attributes,X=O.getAttributes(),Z=P.defaultAttributeValues;for(const Q in X){const k=X[Q];if(k.location>=0){let nt=Y[Q];if(nt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const _t=nt.normalized,vt=nt.itemSize,zt=t.get(nt);if(zt===void 0)continue;const Ht=zt.buffer,Yt=zt.type,Gt=zt.bytesPerElement,J=Yt===n.INT||Yt===n.UNSIGNED_INT||nt.gpuType===wc;if(nt.isInterleavedBufferAttribute){const st=nt.data,Mt=st.stride,wt=nt.offset;if(st.isInstancedInterleavedBuffer){for(let Tt=0;Tt<k.locationSize;Tt++)h(k.location+Tt,st.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)m(k.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Ht);for(let Tt=0;Tt<k.locationSize;Tt++)M(k.location+Tt,vt/k.locationSize,Yt,_t,Mt*Gt,(wt+vt/k.locationSize*Tt)*Gt,J)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)h(k.location+st,nt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<k.locationSize;st++)m(k.location+st);n.bindBuffer(n.ARRAY_BUFFER,Ht);for(let st=0;st<k.locationSize;st++)M(k.location+st,vt/k.locationSize,Yt,_t,vt*Gt,vt/k.locationSize*st*Gt,J)}}else if(Z!==void 0){const _t=Z[Q];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(k.location,_t);break;case 3:n.vertexAttrib3fv(k.location,_t);break;case 4:n.vertexAttrib4fv(k.location,_t);break;default:n.vertexAttrib1fv(k.location,_t)}}}}E()}function A(){D();for(const S in i){const P=i[S];for(const O in P){const V=P[O];for(const Y in V)u(V[Y].object),delete V[Y];delete P[O]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const O in P){const V=P[O];for(const Y in V)u(V[Y].object),delete V[Y];delete P[O]}delete i[S.id]}function y(S){for(const P in i){const O=i[P];if(O[S.id]===void 0)continue;const V=O[S.id];for(const Y in V)u(V[Y].object),delete V[Y];delete O[S.id]}}function D(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:E}}function Hg(n,t,e){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let _=0;_<f;_++)d+=u[_];e.update(d,i,1)}function l(c,u,f,p){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)o(c[_],u[_],p[_]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g]*p[g];e.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vg(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==xn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const D=y===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ln&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Tn&&!D)}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function kg(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Mi,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||i!==0||r;return r=p,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){const _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const E=s?0:i,M=E*4;let v=h.clippingState||null;l.value=v,v=u(_,p,M,d);for(let A=0;A!==M;++A)v[A]=e[A];h.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,p,d,_){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const h=d+g*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,v=d;M!==g;++M,v+=4)o.copy(f[M]).applyMatrix4(E,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Gg(n){let t=new WeakMap;function e(o,a){return a===Fa?o.mapping=_r:a===Oa&&(o.mapping=vr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fa||a===Oa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new sp(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const cr=4,Jl=[.125,.215,.35,.446,.526,.582],bi=20,ha=new wh,Kl=new Jt;let fa=null,da=0,pa=0,ma=!1;const yi=(1+Math.sqrt(5))/2,rr=1/yi,jl=[new N(-yi,rr,0),new N(yi,rr,0),new N(-rr,0,yi),new N(rr,0,yi),new N(0,yi,-rr),new N(0,yi,rr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Wg=new N;class Ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=Wg}=s;fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,da,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:ps,format:xn,colorSpace:xr,depthBuffer:!1},r=tu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(s)),this._blurMaterial=$g(s,t,e)}return r}_compileMaterial(t){const e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,i,r,s){const l=new hn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Kl),f.toneMapping=ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const g=new Xn({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new ke(new dn,g);let h=!1;const E=t.background;E?E.isColor&&(g.color.copy(E),t.background=null,h=!0):(g.color.copy(Kl),h=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const A=this._cubeSize;Ys(r,v*A,M>2?A:0,A,A),f.setRenderTarget(r),h&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===_r||t.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ys(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ha)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jl[(r-s-1)%jl.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ke(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*bi-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const h=[];let E=0;for(let y=0;y<bi;++y){const D=y/g,b=Math.exp(-D*D/2);h.push(b),y===0?E+=b:y<m&&(E+=2*b)}for(let y=0;y<h.length;y++)h[y]=h[y]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=_,p.mipInt.value=M-i;const v=this._sizeLods[r],A=3*v*(r>M-cr?r-M+cr:0),w=4*(this._cubeSize-v);Ys(e,A,w,3*v,2*v),l.setRenderTarget(e),l.render(f,ha)}}function Xg(n){const t=[],e=[],i=[];let r=n;const s=n-cr+1+Jl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>n-cr?l=Jl[o-n+cr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,_=6,g=3,m=2,h=1,E=new Float32Array(g*_*d),M=new Float32Array(m*_*d),v=new Float32Array(h*_*d);for(let w=0;w<d;w++){const y=w%3*2/3-1,D=w>2?0:-1,b=[y,D,0,y+2/3,D,0,y+2/3,D+1,0,y,D,0,y+2/3,D+1,0,y,D+1,0];E.set(b,g*_*w),M.set(p,m*_*w);const S=[w,w,w,w,w,w];v.set(S,h*_*w)}const A=new Ie;A.setAttribute("position",new Xe(E,g)),A.setAttribute("uv",new Xe(M,m)),A.setAttribute("faceIndex",new Xe(v,h)),t.push(A),r>cr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tu(n,t,e){const i=new Di(n,t,e);return i.texture.mapping=To,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function $g(n,t,e){const i=new Float32Array(bi),r=new N(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:kc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function eu(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function nu(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function qg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fa||l===Oa,u=l===_r||l===vr;if(c||u){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ql(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new Ql(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Yg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Zg(n,t,e,i){const r={},s=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete r[p.id];const d=s.get(p);d&&(t.remove(d),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function l(f){const p=f.attributes;for(const d in p)t.update(p[d],n.ARRAY_BUFFER)}function c(f){const p=[],d=f.index,_=f.attributes.position;let g=0;if(d!==null){const E=d.array;g=d.version;for(let M=0,v=E.length;M<v;M+=3){const A=E[M+0],w=E[M+1],y=E[M+2];p.push(A,w,w,y,y,A)}}else if(_!==void 0){const E=_.array;g=_.version;for(let M=0,v=E.length/3-1;M<v;M+=3){const A=M+0,w=M+1,y=M+2;p.push(A,w,w,y,y,A)}}else return;const m=new(nh(p)?ch:ah)(p,1);m.version=g;const h=s.get(f);h&&t.remove(h),s.set(f,m)}function u(f){const p=s.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Jg(n,t,e){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,s,p*o),e.update(d,i,1)}function c(p,d,_){_!==0&&(n.drawElementsInstanced(i,d,s,p*o,_),e.update(d,i,_))}function u(p,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,_);let m=0;for(let h=0;h<_;h++)m+=d[h];e.update(m,i,1)}function f(p,d,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)c(p[h]/o,d[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,p,0,g,0,_);let h=0;for(let E=0;E<_;E++)h+=d[E]*g[E];e.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Kg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function jg(n,t,e){const i=new WeakMap,r=new xe;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=i.get(a);if(p===void 0||p.count!==f){let S=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;p!==void 0&&p.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const y=new Float32Array(A*w*4*f),D=new ih(y,A,w,f);D.type=Tn,D.needsUpdate=!0;const b=v*4;for(let P=0;P<f;P++){const O=h[P],V=E[P],Y=M[P],X=A*w*4*P;for(let Z=0;Z<O.count;Z++){const Q=Z*b;_===!0&&(r.fromBufferAttribute(O,Z),y[X+Q+0]=r.x,y[X+Q+1]=r.y,y[X+Q+2]=r.z,y[X+Q+3]=0),g===!0&&(r.fromBufferAttribute(V,Z),y[X+Q+4]=r.x,y[X+Q+5]=r.y,y[X+Q+6]=r.z,y[X+Q+7]=0),m===!0&&(r.fromBufferAttribute(Y,Z),y[X+Q+8]=r.x,y[X+Q+9]=r.y,y[X+Q+10]=r.z,y[X+Q+11]=Y.itemSize===4?r.w:1)}}p={count:f,texture:D,size:new mt(A,w)},i.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Qg(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Ch=new Oe,iu=new gh(1,1),Ph=new ih,Lh=new kd,Dh=new hh,ru=[],su=[],ou=new Float32Array(16),au=new Float32Array(9),cu=new Float32Array(4);function Ar(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=ru[r];if(s===void 0&&(s=new Float32Array(r),ru[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Te(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ae(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Po(n,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function t_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function e_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2fv(this.addr,t),Ae(e,t)}}function n_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;n.uniform3fv(this.addr,t),Ae(e,t)}}function i_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4fv(this.addr,t),Ae(e,t)}}function r_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;cu.set(i),n.uniformMatrix2fv(this.addr,!1,cu),Ae(e,i)}}function s_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;au.set(i),n.uniformMatrix3fv(this.addr,!1,au),Ae(e,i)}}function o_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;ou.set(i),n.uniformMatrix4fv(this.addr,!1,ou),Ae(e,i)}}function a_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function c_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2iv(this.addr,t),Ae(e,t)}}function l_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3iv(this.addr,t),Ae(e,t)}}function u_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4iv(this.addr,t),Ae(e,t)}}function h_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2uiv(this.addr,t),Ae(e,t)}}function d_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3uiv(this.addr,t),Ae(e,t)}}function p_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4uiv(this.addr,t),Ae(e,t)}}function m_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(iu.compareFunction=eh,s=iu):s=Ch,e.setTexture2D(t||s,r)}function g_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Lh,r)}function __(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Dh,r)}function v_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ph,r)}function x_(n){switch(n){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return r_;case 35675:return s_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return c_;case 35668:case 35672:return l_;case 35669:case 35673:return u_;case 5125:return h_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}function M_(n,t){n.uniform1fv(this.addr,t)}function y_(n,t){const e=Ar(t,this.size,2);n.uniform2fv(this.addr,e)}function S_(n,t){const e=Ar(t,this.size,3);n.uniform3fv(this.addr,e)}function E_(n,t){const e=Ar(t,this.size,4);n.uniform4fv(this.addr,e)}function b_(n,t){const e=Ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function T_(n,t){const e=Ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function A_(n,t){const e=Ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function w_(n,t){n.uniform1iv(this.addr,t)}function R_(n,t){n.uniform2iv(this.addr,t)}function C_(n,t){n.uniform3iv(this.addr,t)}function P_(n,t){n.uniform4iv(this.addr,t)}function L_(n,t){n.uniform1uiv(this.addr,t)}function D_(n,t){n.uniform2uiv(this.addr,t)}function I_(n,t){n.uniform3uiv(this.addr,t)}function U_(n,t){n.uniform4uiv(this.addr,t)}function N_(n,t,e){const i=this.cache,r=t.length,s=Po(e,r);Te(i,s)||(n.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ch,s[o])}function F_(n,t,e){const i=this.cache,r=t.length,s=Po(e,r);Te(i,s)||(n.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Lh,s[o])}function O_(n,t,e){const i=this.cache,r=t.length,s=Po(e,r);Te(i,s)||(n.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Dh,s[o])}function B_(n,t,e){const i=this.cache,r=t.length,s=Po(e,r);Te(i,s)||(n.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ph,s[o])}function z_(n){switch(n){case 5126:return M_;case 35664:return y_;case 35665:return S_;case 35666:return E_;case 35674:return b_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return w_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return I_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}class H_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}}class V_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z_(e.type)}}class k_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function lu(n,t){n.seq.push(t),n.map[t.id]=t}function G_(n,t,e){const i=n.name,r=i.length;for(ga.lastIndex=0;;){const s=ga.exec(i),o=ga.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){lu(e,c===void 0?new H_(a,n,t):new V_(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new k_(a),lu(e,f)),e=f}}}class oo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);G_(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function uu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const W_=37297;let X_=0;function $_(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const hu=new Wt;function q_(n){te._getMatrix(hu,te.workingColorSpace,n);const t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case po:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+$_(n.getShaderSource(t),a)}else return s}function Y_(n,t){const e=q_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z_(n,t){let e;switch(t){case ed:e="Linear";break;case nd:e="Reinhard";break;case id:e="Cineon";break;case rd:e="ACESFilmic";break;case od:e="AgX";break;case ad:e="Neutral";break;case sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zs=new N;function J_(){te.getLuminanceCoefficients(Zs);const n=Zs.x.toFixed(4),t=Zs.y.toFixed(4),e=Zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function j_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Q_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $r(n){return n!==""}function du(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(tv,nv)}const ev=new Map;function nv(n,t){let e=Xt[t];if(e===void 0){const i=ev.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}const iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(n){return n.replace(iv,rv)}function rv(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function ov(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case vr:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function av(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function cv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xu:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case td:t="ENVMAP_BLENDING_ADD";break}return t}function lv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function uv(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=sv(e),c=ov(e),u=av(e),f=cv(e),p=lv(e),d=K_(e),_=j_(s),g=r.createProgram();let m,h,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter($r).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter($r).join(`
`),h.length>0&&(h+=`
`)):(m=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),h=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Xt.tonemapping_pars_fragment:"",e.toneMapping!==ni?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=vc(o),o=du(o,e),o=pu(o,e),a=vc(a),a=du(a,e),a=pu(a,e),o=mu(o),a=mu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=E+m+o,v=E+h+a,A=uu(r,r.VERTEX_SHADER,M),w=uu(r,r.FRAGMENT_SHADER,v);r.attachShader(g,A),r.attachShader(g,w),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function y(P){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(g)||"",V=r.getShaderInfoLog(A)||"",Y=r.getShaderInfoLog(w)||"",X=O.trim(),Z=V.trim(),Q=Y.trim();let k=!0,nt=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,A,w);else{const _t=fu(r,A,"vertex"),vt=fu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+_t+`
`+vt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Z===""||Q==="")&&(nt=!1);nt&&(P.diagnostics={runnable:k,programLog:X,vertexShader:{log:Z,prefix:m},fragmentShader:{log:Q,prefix:h}})}r.deleteShader(A),r.deleteShader(w),D=new oo(r,g),b=Q_(r,g)}let D;this.getUniforms=function(){return D===void 0&&y(this),D};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,W_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}let hv=0;class fv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new dv(t),e.set(t,i)),i}}class dv{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}}function pv(n,t,e,i,r,s,o){const a=new sh,l=new fv,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let d=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,P,O,V){const Y=O.fog,X=V.geometry,Z=b.isMeshStandardMaterial?O.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),k=Q&&Q.mapping===To?Q.image.height:null,nt=_[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const _t=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=_t!==void 0?_t.length:0;let zt=0;X.morphAttributes.position!==void 0&&(zt=1),X.morphAttributes.normal!==void 0&&(zt=2),X.morphAttributes.color!==void 0&&(zt=3);let Ht,Yt,Gt,J;if(nt){const ee=En[nt];Ht=ee.vertexShader,Yt=ee.fragmentShader}else Ht=b.vertexShader,Yt=b.fragmentShader,l.update(b),Gt=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);const st=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),wt=V.isInstancedMesh===!0,Tt=V.isBatchedMesh===!0,Ot=!!b.map,Zt=!!b.matcap,L=!!Q,at=!!b.aoMap,tt=!!b.lightMap,K=!!b.bumpMap,j=!!b.normalMap,F=!!b.displacementMap,G=!!b.emissiveMap,et=!!b.metalnessMap,Ut=!!b.roughnessMap,Lt=b.anisotropy>0,C=b.clearcoat>0,x=b.dispersion>0,R=b.iridescence>0,U=b.sheen>0,W=b.transmission>0,H=Lt&&!!b.anisotropyMap,ut=C&&!!b.clearcoatMap,lt=C&&!!b.clearcoatNormalMap,St=C&&!!b.clearcoatRoughnessMap,gt=R&&!!b.iridescenceMap,it=R&&!!b.iridescenceThicknessMap,ht=U&&!!b.sheenColorMap,Dt=U&&!!b.sheenRoughnessMap,Rt=!!b.specularMap,ot=!!b.specularColorMap,yt=!!b.specularIntensityMap,I=W&&!!b.transmissionMap,ct=W&&!!b.thicknessMap,ft=!!b.gradientMap,bt=!!b.alphaMap,dt=b.alphaTest>0,rt=!!b.alphaHash,Pt=!!b.extensions;let kt=ni;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(kt=n.toneMapping);const le={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:Ht,fragmentShader:Yt,defines:b.defines,customVertexShaderID:Gt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&V._colorsTexture!==null,instancing:wt,instancingColor:wt&&V.instanceColor!==null,instancingMorph:wt&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:xr,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:Zt,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:k,aoMap:at,lightMap:tt,bumpMap:K,normalMap:j,displacementMap:p&&F,emissiveMap:G,normalMapObjectSpace:j&&b.normalMapType===hd,normalMapTangentSpace:j&&b.normalMapType===th,metalnessMap:et,roughnessMap:Ut,anisotropy:Lt,anisotropyMap:H,clearcoat:C,clearcoatMap:ut,clearcoatNormalMap:lt,clearcoatRoughnessMap:St,dispersion:x,iridescence:R,iridescenceMap:gt,iridescenceThicknessMap:it,sheen:U,sheenColorMap:ht,sheenRoughnessMap:Dt,specularMap:Rt,specularColorMap:ot,specularIntensityMap:yt,transmission:W,transmissionMap:I,thicknessMap:ct,gradientMap:ft,opaque:b.transparent===!1&&b.blending===lr&&b.alphaToCoverage===!1,alphaMap:bt,alphaTest:dt,alphaHash:rt,combine:b.combine,mapUv:Ot&&g(b.map.channel),aoMapUv:at&&g(b.aoMap.channel),lightMapUv:tt&&g(b.lightMap.channel),bumpMapUv:K&&g(b.bumpMap.channel),normalMapUv:j&&g(b.normalMap.channel),displacementMapUv:F&&g(b.displacementMap.channel),emissiveMapUv:G&&g(b.emissiveMap.channel),metalnessMapUv:et&&g(b.metalnessMap.channel),roughnessMapUv:Ut&&g(b.roughnessMap.channel),anisotropyMapUv:H&&g(b.anisotropyMap.channel),clearcoatMapUv:ut&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&g(b.sheenRoughnessMap.channel),specularMapUv:Rt&&g(b.specularMap.channel),specularColorMapUv:ot&&g(b.specularColorMap.channel),specularIntensityMapUv:yt&&g(b.specularIntensityMap.channel),transmissionMapUv:I&&g(b.transmissionMap.channel),thicknessMapUv:ct&&g(b.thicknessMap.channel),alphaMapUv:bt&&g(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(j||Lt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Ot||bt),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&te.getTransfer(b.map.colorSpace)===re,decodeVideoTextureEmissive:G&&b.emissiveMap.isVideoTexture===!0&&te.getTransfer(b.emissiveMap.colorSpace)===re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===en,flipSided:b.side===We,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function h(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(E(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function E(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=_[b.type];let P;if(S){const O=En[S];P=ep.clone(O.uniforms)}else P=b.uniforms;return P}function A(b,S){let P;for(let O=0,V=u.length;O<V;O++){const Y=u[O];if(Y.cacheKey===S){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new uv(n,S,b,s),u.push(P)),P}function w(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function y(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:y,programs:u,dispose:D}}function mv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function gv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _u(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vu(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,p,d,_,g,m){let h=n[t];return h===void 0?(h={id:f.id,object:f,geometry:p,material:d,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[t]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=d,h.groupOrder=_,h.renderOrder=f.renderOrder,h.z=g,h.group=m),t++,h}function a(f,p,d,_,g,m){const h=o(f,p,d,_,g,m);d.transmission>0?i.push(h):d.transparent===!0?r.push(h):e.push(h)}function l(f,p,d,_,g,m){const h=o(f,p,d,_,g,m);d.transmission>0?i.unshift(h):d.transparent===!0?r.unshift(h):e.unshift(h)}function c(f,p){e.length>1&&e.sort(f||gv),i.length>1&&i.sort(p||_u),r.length>1&&r.sort(p||_u)}function u(){for(let f=t,p=n.length;f<p;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function _v(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new vu,n.set(i,[o])):r>=s.length?(o=new vu,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function vv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Jt};break;case"SpotLight":e={position:new N,direction:new N,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function xv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Mv=0;function yv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sv(n){const t=new vv,e=xv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,s=new ce,o=new ce;function a(c){let u=0,f=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,_=0,g=0,m=0,h=0,E=0,M=0,v=0,A=0,w=0,y=0;c.sort(yv);for(let b=0,S=c.length;b<S;b++){const P=c[b],O=P.color,V=P.intensity,Y=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*V,f+=O.g*V,p+=O.b*V;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],V);y++}else if(P.isDirectionalLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,k=e.get(P);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=P.shadow.matrix,E++}i.directional[d]=Z,d++}else if(P.isSpotLight){const Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(O).multiplyScalar(V),Z.distance=Y,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[g]=Z;const Q=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,Q.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[g]=Q.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=X,v++}g++}else if(P.isRectAreaLight){const Z=t.get(P);Z.color.copy(O).multiplyScalar(V),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Z,m++}else if(P.isPointLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const Q=P.shadow,k=e.get(P);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,k.shadowCameraNear=Q.camera.near,k.shadowCameraFar=Q.camera.far,i.pointShadow[_]=k,i.pointShadowMap[_]=X,i.pointShadowMatrix[_]=P.shadow.matrix,M++}i.point[_]=Z,_++}else if(P.isHemisphereLight){const Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(V),Z.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[h]=Z,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;const D=i.hash;(D.directionalLength!==d||D.pointLength!==_||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==h||D.numDirectionalShadows!==E||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==A||D.numLightProbes!==y)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=y,D.directionalLength=d,D.pointLength=_,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=h,D.numDirectionalShadows=E,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=A,D.numLightProbes=y,i.version=Mv++)}function l(c,u){let f=0,p=0,d=0,_=0,g=0;const m=u.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){const M=c[h];if(M.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const v=i.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function xu(n){const t=new Sv(n),e=[],i=[];function r(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ev(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new xu(n),t.set(r,[a])):s>=o.length?(a=new xu(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Av(n,t,e){let i=new Oc;const r=new mt,s=new mt,o=new xe,a=new Jp({depthPacking:ud}),l=new Kp,c={},u=e.maxTextureSize,f={[si]:We,[We]:si,[en]:en},p=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:bv,fragmentShader:Tv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const _=new Ie;_.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ke(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let h=this.type;this.render=function(w,y,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ei),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=h!==Vn&&this.type===Vn,Y=h===Vn&&this.type!==Vn;for(let X=0,Z=w.length;X<Z;X++){const Q=w[X],k=Q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const nt=k.getFrameExtents();if(r.multiply(nt),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,k.mapSize.y=s.y)),k.map===null||V===!0||Y===!0){const vt=this.type!==Vn?{minFilter:sn,magFilter:sn}:{};k.map!==null&&k.map.dispose(),k.map=new Di(r.x,r.y,vt),k.map.texture.name=Q.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const _t=k.getViewportCount();for(let vt=0;vt<_t;vt++){const zt=k.getViewport(vt);o.set(s.x*zt.x,s.y*zt.y,s.x*zt.z,s.y*zt.w),O.viewport(o),k.updateMatrices(Q,vt),i=k.getFrustum(),v(y,D,k.camera,Q,this.type)}k.isPointLightShadow!==!0&&this.type===Vn&&E(k,D),k.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,P)};function E(w,y){const D=t.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Di(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,D,p,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,D,d,g,null)}function M(w,y,D,b){let S=null;const P=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)S=P;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const O=S.uuid,V=y.uuid;let Y=c[O];Y===void 0&&(Y={},c[O]=Y);let X=Y[V];X===void 0&&(X=S.clone(),Y[V]=X,y.addEventListener("dispose",A)),S=X}if(S.visible=y.visible,S.wireframe=y.wireframe,b===Vn?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:f[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=n.properties.get(S);O.light=D}return S}function v(w,y,D,b,S){if(w.visible===!1)return;if(w.layers.test(y.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Vn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const V=t.update(w),Y=w.material;if(Array.isArray(Y)){const X=V.groups;for(let Z=0,Q=X.length;Z<Q;Z++){const k=X[Z],nt=Y[k.materialIndex];if(nt&&nt.visible){const _t=M(w,nt,b,S);w.onBeforeShadow(n,w,y,D,V,_t,k),n.renderBufferDirect(D,null,V,_t,w,k),w.onAfterShadow(n,w,y,D,V,_t,k)}}}else if(Y.visible){const X=M(w,Y,b,S);w.onBeforeShadow(n,w,y,D,V,X,null),n.renderBufferDirect(D,null,V,X,w,null),w.onAfterShadow(n,w,y,D,V,X,null)}}const O=w.children;for(let V=0,Y=O.length;V<Y;V++)v(O[V],y,D,b,S)}function A(w){w.target.removeEventListener("dispose",A);for(const D in c){const b=c[D],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const wv={[Ca]:Pa,[La]:Ua,[Da]:Na,[gr]:Ia,[Pa]:Ca,[Ua]:La,[Na]:Da,[Ia]:gr};function Rv(n,t){function e(){let I=!1;const ct=new xe;let ft=null;const bt=new xe(0,0,0,0);return{setMask:function(dt){ft!==dt&&!I&&(n.colorMask(dt,dt,dt,dt),ft=dt)},setLocked:function(dt){I=dt},setClear:function(dt,rt,Pt,kt,le){le===!0&&(dt*=kt,rt*=kt,Pt*=kt),ct.set(dt,rt,Pt,kt),bt.equals(ct)===!1&&(n.clearColor(dt,rt,Pt,kt),bt.copy(ct))},reset:function(){I=!1,ft=null,bt.set(-1,0,0,0)}}}function i(){let I=!1,ct=!1,ft=null,bt=null,dt=null;return{setReversed:function(rt){if(ct!==rt){const Pt=t.get("EXT_clip_control");rt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ct=rt;const kt=dt;dt=null,this.setClear(kt)}},getReversed:function(){return ct},setTest:function(rt){rt?st(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(rt){ft!==rt&&!I&&(n.depthMask(rt),ft=rt)},setFunc:function(rt){if(ct&&(rt=wv[rt]),bt!==rt){switch(rt){case Ca:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=rt}},setLocked:function(rt){I=rt},setClear:function(rt){dt!==rt&&(ct&&(rt=1-rt),n.clearDepth(rt),dt=rt)},reset:function(){I=!1,ft=null,bt=null,dt=null,ct=!1}}}function r(){let I=!1,ct=null,ft=null,bt=null,dt=null,rt=null,Pt=null,kt=null,le=null;return{setTest:function(ee){I||(ee?st(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(ee){ct!==ee&&!I&&(n.stencilMask(ee),ct=ee)},setFunc:function(ee,Nn,Sn){(ft!==ee||bt!==Nn||dt!==Sn)&&(n.stencilFunc(ee,Nn,Sn),ft=ee,bt=Nn,dt=Sn)},setOp:function(ee,Nn,Sn){(rt!==ee||Pt!==Nn||kt!==Sn)&&(n.stencilOp(ee,Nn,Sn),rt=ee,Pt=Nn,kt=Sn)},setLocked:function(ee){I=ee},setClear:function(ee){le!==ee&&(n.clearStencil(ee),le=ee)},reset:function(){I=!1,ct=null,ft=null,bt=null,dt=null,rt=null,Pt=null,kt=null,le=null}}}const s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},p=new WeakMap,d=[],_=null,g=!1,m=null,h=null,E=null,M=null,v=null,A=null,w=null,y=new Jt(0,0,0),D=0,b=!1,S=null,P=null,O=null,V=null,Y=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(k)[1]),Z=Q>=1):k.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Z=Q>=2);let nt=null,_t={};const vt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),Ht=new xe().fromArray(vt),Yt=new xe().fromArray(zt);function Gt(I,ct,ft,bt){const dt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(I,rt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<ft;Pt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(ct+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return rt}const J={};J[n.TEXTURE_2D]=Gt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(gr),K(!1),j(hl),st(n.CULL_FACE),at(ei);function st(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Mt(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function wt(I,ct){return f[I]!==ct?(n.bindFramebuffer(I,ct),f[I]=ct,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ct),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Tt(I,ct){let ft=d,bt=!1;if(I){ft=p.get(ct),ft===void 0&&(ft=[],p.set(ct,ft));const dt=I.textures;if(ft.length!==dt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Pt=dt.length;rt<Pt;rt++)ft[rt]=n.COLOR_ATTACHMENT0+rt;ft.length=dt.length,bt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,bt=!0);bt&&n.drawBuffers(ft)}function Ot(I){return _!==I?(n.useProgram(I),_=I,!0):!1}const Zt={[Ei]:n.FUNC_ADD,[Ff]:n.FUNC_SUBTRACT,[Of]:n.FUNC_REVERSE_SUBTRACT};Zt[Bf]=n.MIN,Zt[zf]=n.MAX;const L={[Hf]:n.ZERO,[Vf]:n.ONE,[kf]:n.SRC_COLOR,[wa]:n.SRC_ALPHA,[Yf]:n.SRC_ALPHA_SATURATE,[$f]:n.DST_COLOR,[Wf]:n.DST_ALPHA,[Gf]:n.ONE_MINUS_SRC_COLOR,[Ra]:n.ONE_MINUS_SRC_ALPHA,[qf]:n.ONE_MINUS_DST_COLOR,[Xf]:n.ONE_MINUS_DST_ALPHA,[Zf]:n.CONSTANT_COLOR,[Jf]:n.ONE_MINUS_CONSTANT_COLOR,[Kf]:n.CONSTANT_ALPHA,[jf]:n.ONE_MINUS_CONSTANT_ALPHA};function at(I,ct,ft,bt,dt,rt,Pt,kt,le,ee){if(I===ei){g===!0&&(Mt(n.BLEND),g=!1);return}if(g===!1&&(st(n.BLEND),g=!0),I!==Nf){if(I!==m||ee!==b){if((h!==Ei||v!==Ei)&&(n.blendEquation(n.FUNC_ADD),h=Ei,v=Ei),ee)switch(I){case lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fo:n.blendFunc(n.ONE,n.ONE);break;case fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,M=null,A=null,w=null,y.set(0,0,0),D=0,m=I,b=ee}return}dt=dt||ct,rt=rt||ft,Pt=Pt||bt,(ct!==h||dt!==v)&&(n.blendEquationSeparate(Zt[ct],Zt[dt]),h=ct,v=dt),(ft!==E||bt!==M||rt!==A||Pt!==w)&&(n.blendFuncSeparate(L[ft],L[bt],L[rt],L[Pt]),E=ft,M=bt,A=rt,w=Pt),(kt.equals(y)===!1||le!==D)&&(n.blendColor(kt.r,kt.g,kt.b,le),y.copy(kt),D=le),m=I,b=!1}function tt(I,ct){I.side===en?Mt(n.CULL_FACE):st(n.CULL_FACE);let ft=I.side===We;ct&&(ft=!ft),K(ft),I.blending===lr&&I.transparent===!1?at(ei):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const bt=I.stencilWrite;a.setTest(bt),bt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),G(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(I){S!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),S=I)}function j(I){I!==Df?(st(n.CULL_FACE),I!==P&&(I===hl?n.cullFace(n.BACK):I===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),P=I}function F(I){I!==O&&(Z&&n.lineWidth(I),O=I)}function G(I,ct,ft){I?(st(n.POLYGON_OFFSET_FILL),(V!==ct||Y!==ft)&&(n.polygonOffset(ct,ft),V=ct,Y=ft)):Mt(n.POLYGON_OFFSET_FILL)}function et(I){I?st(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function Ut(I){I===void 0&&(I=n.TEXTURE0+X-1),nt!==I&&(n.activeTexture(I),nt=I)}function Lt(I,ct,ft){ft===void 0&&(nt===null?ft=n.TEXTURE0+X-1:ft=nt);let bt=_t[ft];bt===void 0&&(bt={type:void 0,texture:void 0},_t[ft]=bt),(bt.type!==I||bt.texture!==ct)&&(nt!==ft&&(n.activeTexture(ft),nt=ft),n.bindTexture(I,ct||J[I]),bt.type=I,bt.texture=ct)}function C(){const I=_t[nt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function U(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function W(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(I){Ht.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Ht.copy(I))}function Dt(I){Yt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Yt.copy(I))}function Rt(I,ct){let ft=c.get(ct);ft===void 0&&(ft=new WeakMap,c.set(ct,ft));let bt=ft.get(I);bt===void 0&&(bt=n.getUniformBlockIndex(ct,I.name),ft.set(I,bt))}function ot(I,ct){const bt=c.get(ct).get(I);l.get(ct)!==bt&&(n.uniformBlockBinding(ct,bt,I.__bindingPointIndex),l.set(ct,bt))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},nt=null,_t={},f={},p=new WeakMap,d=[],_=null,g=!1,m=null,h=null,E=null,M=null,v=null,A=null,w=null,y=new Jt(0,0,0),D=0,b=!1,S=null,P=null,O=null,V=null,Y=null,Ht.set(0,0,n.canvas.width,n.canvas.height),Yt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:st,disable:Mt,bindFramebuffer:wt,drawBuffers:Tt,useProgram:Ot,setBlending:at,setMaterial:tt,setFlipSided:K,setCullFace:j,setLineWidth:F,setPolygonOffset:G,setScissorTest:et,activeTexture:Ut,bindTexture:Lt,unbindTexture:C,compressedTexImage2D:x,compressedTexImage3D:R,texImage2D:gt,texImage3D:it,updateUBOMapping:Rt,uniformBlockBinding:ot,texStorage2D:lt,texStorage3D:St,texSubImage2D:U,texSubImage3D:W,compressedTexSubImage2D:H,compressedTexSubImage3D:ut,scissor:ht,viewport:Dt,reset:yt}}function Cv(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,u=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,x){return d?new OffscreenCanvas(C,x):go("canvas")}function g(C,x,R){let U=1;const W=Lt(C);if((W.width>R||W.height>R)&&(U=R/Math.max(W.width,W.height)),U<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const H=Math.floor(U*W.width),ut=Math.floor(U*W.height);f===void 0&&(f=_(H,ut));const lt=x?_(H,ut):f;return lt.width=H,lt.height=ut,lt.getContext("2d").drawImage(C,0,0,H,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+H+"x"+ut+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),C;return C}function m(C){return C.generateMipmaps}function h(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,x,R,U,W=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let H=x;if(x===n.RED&&(R===n.FLOAT&&(H=n.R32F),R===n.HALF_FLOAT&&(H=n.R16F),R===n.UNSIGNED_BYTE&&(H=n.R8)),x===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.R8UI),R===n.UNSIGNED_SHORT&&(H=n.R16UI),R===n.UNSIGNED_INT&&(H=n.R32UI),R===n.BYTE&&(H=n.R8I),R===n.SHORT&&(H=n.R16I),R===n.INT&&(H=n.R32I)),x===n.RG&&(R===n.FLOAT&&(H=n.RG32F),R===n.HALF_FLOAT&&(H=n.RG16F),R===n.UNSIGNED_BYTE&&(H=n.RG8)),x===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RG8UI),R===n.UNSIGNED_SHORT&&(H=n.RG16UI),R===n.UNSIGNED_INT&&(H=n.RG32UI),R===n.BYTE&&(H=n.RG8I),R===n.SHORT&&(H=n.RG16I),R===n.INT&&(H=n.RG32I)),x===n.RGB_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RGB8UI),R===n.UNSIGNED_SHORT&&(H=n.RGB16UI),R===n.UNSIGNED_INT&&(H=n.RGB32UI),R===n.BYTE&&(H=n.RGB8I),R===n.SHORT&&(H=n.RGB16I),R===n.INT&&(H=n.RGB32I)),x===n.RGBA_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),R===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),R===n.UNSIGNED_INT&&(H=n.RGBA32UI),R===n.BYTE&&(H=n.RGBA8I),R===n.SHORT&&(H=n.RGBA16I),R===n.INT&&(H=n.RGBA32I)),x===n.RGB&&(R===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),R===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),x===n.RGBA){const ut=W?po:te.getTransfer(U);R===n.FLOAT&&(H=n.RGBA32F),R===n.HALF_FLOAT&&(H=n.RGBA16F),R===n.UNSIGNED_BYTE&&(H=ut===re?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function v(C,x){let R;return C?x===null||x===Li||x===es?R=n.DEPTH24_STENCIL8:x===Tn?R=n.DEPTH32F_STENCIL8:x===ts&&(R=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Li||x===es?R=n.DEPTH_COMPONENT24:x===Tn?R=n.DEPTH_COMPONENT32F:x===ts&&(R=n.DEPTH_COMPONENT16),R}function A(C,x){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==sn&&C.minFilter!==bn?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function w(C){const x=C.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&u.delete(x)}function y(C){const x=C.target;x.removeEventListener("dispose",y),S(x)}function D(C){const x=i.get(C);if(x.__webglInit===void 0)return;const R=C.source,U=p.get(R);if(U){const W=U[x.__cacheKey];W.usedTimes--,W.usedTimes===0&&b(C),Object.keys(U).length===0&&p.delete(R)}i.remove(C)}function b(C){const x=i.get(C);n.deleteTexture(x.__webglTexture);const R=C.source,U=p.get(R);delete U[x.__cacheKey],o.memory.textures--}function S(C){const x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(x.__webglFramebuffer[U]))for(let W=0;W<x.__webglFramebuffer[U].length;W++)n.deleteFramebuffer(x.__webglFramebuffer[U][W]);else n.deleteFramebuffer(x.__webglFramebuffer[U]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[U])}else{if(Array.isArray(x.__webglFramebuffer))for(let U=0;U<x.__webglFramebuffer.length;U++)n.deleteFramebuffer(x.__webglFramebuffer[U]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let U=0;U<x.__webglColorRenderbuffer.length;U++)x.__webglColorRenderbuffer[U]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[U]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const R=C.textures;for(let U=0,W=R.length;U<W;U++){const H=i.get(R[U]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(R[U])}i.remove(C)}let P=0;function O(){P=0}function V(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function Y(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function X(C,x){const R=i.get(C);if(C.isVideoTexture&&et(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&R.__version!==C.version){const U=C.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(R,C,x);return}}else C.isExternalTexture&&(R.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+x)}function Z(C,x){const R=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&R.__version!==C.version){J(R,C,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+x)}function Q(C,x){const R=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&R.__version!==C.version){J(R,C,x);return}e.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+x)}function k(C,x){const R=i.get(C);if(C.version>0&&R.__version!==C.version){st(R,C,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+x)}const nt={[Ba]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},_t={[sn]:n.NEAREST,[cd]:n.NEAREST_MIPMAP_NEAREST,[Ms]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},vt={[fd]:n.NEVER,[vd]:n.ALWAYS,[dd]:n.LESS,[eh]:n.LEQUAL,[pd]:n.EQUAL,[_d]:n.GEQUAL,[md]:n.GREATER,[gd]:n.NOTEQUAL};function zt(C,x){if(x.type===Tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===bn||x.magFilter===No||x.magFilter===Ms||x.magFilter===Ai||x.minFilter===bn||x.minFilter===No||x.minFilter===Ms||x.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,nt[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,nt[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,nt[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,_t[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,_t[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,vt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===sn||x.minFilter!==Ms&&x.minFilter!==Ai||x.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const R=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ht(C,x){let R=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",w));const U=x.source;let W=p.get(U);W===void 0&&(W={},p.set(U,W));const H=Y(x);if(H!==C.__cacheKey){W[H]===void 0&&(W[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,R=!0),W[H].usedTimes++;const ut=W[C.__cacheKey];ut!==void 0&&(W[C.__cacheKey].usedTimes--,ut.usedTimes===0&&b(x)),C.__cacheKey=H,C.__webglTexture=W[H].texture}return R}function Yt(C,x,R){return Math.floor(Math.floor(C/R)/x)}function Gt(C,x,R,U){const H=C.updateRanges;if(H.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,R,U,x.data);else{H.sort((it,ht)=>it.start-ht.start);let ut=0;for(let it=1;it<H.length;it++){const ht=H[ut],Dt=H[it],Rt=ht.start+ht.count,ot=Yt(Dt.start,x.width,4),yt=Yt(ht.start,x.width,4);Dt.start<=Rt+1&&ot===yt&&Yt(Dt.start+Dt.count-1,x.width,4)===ot?ht.count=Math.max(ht.count,Dt.start+Dt.count-ht.start):(++ut,H[ut]=Dt)}H.length=ut+1;const lt=n.getParameter(n.UNPACK_ROW_LENGTH),St=n.getParameter(n.UNPACK_SKIP_PIXELS),gt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let it=0,ht=H.length;it<ht;it++){const Dt=H[it],Rt=Math.floor(Dt.start/4),ot=Math.ceil(Dt.count/4),yt=Rt%x.width,I=Math.floor(Rt/x.width),ct=ot,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,yt,I,ct,ft,R,U,x.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,St),n.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function J(C,x,R){let U=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(U=n.TEXTURE_3D);const W=Ht(C,x),H=x.source;e.bindTexture(U,C.__webglTexture,n.TEXTURE0+R);const ut=i.get(H);if(H.version!==ut.__version||W===!0){e.activeTexture(n.TEXTURE0+R);const lt=te.getPrimaries(te.workingColorSpace),St=x.colorSpace===Qn?null:te.getPrimaries(x.colorSpace),gt=x.colorSpace===Qn||lt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let it=g(x.image,!1,r.maxTextureSize);it=Ut(x,it);const ht=s.convert(x.format,x.colorSpace),Dt=s.convert(x.type);let Rt=M(x.internalFormat,ht,Dt,x.colorSpace,x.isVideoTexture);zt(U,x);let ot;const yt=x.mipmaps,I=x.isVideoTexture!==!0,ct=ut.__version===void 0||W===!0,ft=H.dataReady,bt=A(x,it);if(x.isDepthTexture)Rt=v(x.format===is,x.type),ct&&(I?e.texStorage2D(n.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,ht,Dt,null));else if(x.isDataTexture)if(yt.length>0){I&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Rt,yt[0].width,yt[0].height);for(let dt=0,rt=yt.length;dt<rt;dt++)ot=yt[dt],I?ft&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,ot.width,ot.height,ht,Dt,ot.data):e.texImage2D(n.TEXTURE_2D,dt,Rt,ot.width,ot.height,0,ht,Dt,ot.data);x.generateMipmaps=!1}else I?(ct&&e.texStorage2D(n.TEXTURE_2D,bt,Rt,it.width,it.height),ft&&Gt(x,it,ht,Dt)):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,ht,Dt,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){I&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Rt,yt[0].width,yt[0].height,it.depth);for(let dt=0,rt=yt.length;dt<rt;dt++)if(ot=yt[dt],x.format!==xn)if(ht!==null)if(I){if(ft)if(x.layerUpdates.size>0){const Pt=Zl(ot.width,ot.height,x.format,x.type);for(const kt of x.layerUpdates){const le=ot.data.subarray(kt*Pt/ot.data.BYTES_PER_ELEMENT,(kt+1)*Pt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,kt,ot.width,ot.height,1,ht,le)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,it.depth,ht,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Rt,ot.width,ot.height,it.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,it.depth,ht,Dt,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Rt,ot.width,ot.height,it.depth,0,ht,Dt,ot.data)}else{I&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Rt,yt[0].width,yt[0].height);for(let dt=0,rt=yt.length;dt<rt;dt++)ot=yt[dt],x.format!==xn?ht!==null?I?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,ot.width,ot.height,ht,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Rt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ft&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,ot.width,ot.height,ht,Dt,ot.data):e.texImage2D(n.TEXTURE_2D,dt,Rt,ot.width,ot.height,0,ht,Dt,ot.data)}else if(x.isDataArrayTexture)if(I){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Rt,it.width,it.height,it.depth),ft)if(x.layerUpdates.size>0){const dt=Zl(it.width,it.height,x.format,x.type);for(const rt of x.layerUpdates){const Pt=it.data.subarray(rt*dt/it.data.BYTES_PER_ELEMENT,(rt+1)*dt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,it.width,it.height,1,ht,Dt,Pt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ht,Dt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,ht,Dt,it.data);else if(x.isData3DTexture)I?(ct&&e.texStorage3D(n.TEXTURE_3D,bt,Rt,it.width,it.height,it.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ht,Dt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,ht,Dt,it.data);else if(x.isFramebufferTexture){if(ct)if(I)e.texStorage2D(n.TEXTURE_2D,bt,Rt,it.width,it.height);else{let dt=it.width,rt=it.height;for(let Pt=0;Pt<bt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,Rt,dt,rt,0,ht,Dt,null),dt>>=1,rt>>=1}}else if(yt.length>0){if(I&&ct){const dt=Lt(yt[0]);e.texStorage2D(n.TEXTURE_2D,bt,Rt,dt.width,dt.height)}for(let dt=0,rt=yt.length;dt<rt;dt++)ot=yt[dt],I?ft&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,ht,Dt,ot):e.texImage2D(n.TEXTURE_2D,dt,Rt,ht,Dt,ot);x.generateMipmaps=!1}else if(I){if(ct){const dt=Lt(it);e.texStorage2D(n.TEXTURE_2D,bt,Rt,dt.width,dt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Dt,it)}else e.texImage2D(n.TEXTURE_2D,0,Rt,ht,Dt,it);m(x)&&h(U),ut.__version=H.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function st(C,x,R){if(x.image.length!==6)return;const U=Ht(C,x),W=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+R);const H=i.get(W);if(W.version!==H.__version||U===!0){e.activeTexture(n.TEXTURE0+R);const ut=te.getPrimaries(te.workingColorSpace),lt=x.colorSpace===Qn?null:te.getPrimaries(x.colorSpace),St=x.colorSpace===Qn||ut===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const gt=x.isCompressedTexture||x.image[0].isCompressedTexture,it=x.image[0]&&x.image[0].isDataTexture,ht=[];for(let rt=0;rt<6;rt++)!gt&&!it?ht[rt]=g(x.image[rt],!0,r.maxCubemapSize):ht[rt]=it?x.image[rt].image:x.image[rt],ht[rt]=Ut(x,ht[rt]);const Dt=ht[0],Rt=s.convert(x.format,x.colorSpace),ot=s.convert(x.type),yt=M(x.internalFormat,Rt,ot,x.colorSpace),I=x.isVideoTexture!==!0,ct=H.__version===void 0||U===!0,ft=W.dataReady;let bt=A(x,Dt);zt(n.TEXTURE_CUBE_MAP,x);let dt;if(gt){I&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,yt,Dt.width,Dt.height);for(let rt=0;rt<6;rt++){dt=ht[rt].mipmaps;for(let Pt=0;Pt<dt.length;Pt++){const kt=dt[Pt];x.format!==xn?Rt!==null?I?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,kt.width,kt.height,Rt,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,yt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,kt.width,kt.height,Rt,ot,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,yt,kt.width,kt.height,0,Rt,ot,kt.data)}}}else{if(dt=x.mipmaps,I&&ct){dt.length>0&&bt++;const rt=Lt(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,yt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(it){I?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ht[rt].width,ht[rt].height,Rt,ot,ht[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,yt,ht[rt].width,ht[rt].height,0,Rt,ot,ht[rt].data);for(let Pt=0;Pt<dt.length;Pt++){const le=dt[Pt].image[rt].image;I?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,le.width,le.height,Rt,ot,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,yt,le.width,le.height,0,Rt,ot,le.data)}}else{I?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt,ot,ht[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,yt,Rt,ot,ht[rt]);for(let Pt=0;Pt<dt.length;Pt++){const kt=dt[Pt];I?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,Rt,ot,kt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,yt,Rt,ot,kt.image[rt])}}}m(x)&&h(n.TEXTURE_CUBE_MAP),H.__version=W.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Mt(C,x,R,U,W,H){const ut=s.convert(R.format,R.colorSpace),lt=s.convert(R.type),St=M(R.internalFormat,ut,lt,R.colorSpace),gt=i.get(x),it=i.get(R);if(it.__renderTarget=x,!gt.__hasExternalTextures){const ht=Math.max(1,x.width>>H),Dt=Math.max(1,x.height>>H);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?e.texImage3D(W,H,St,ht,Dt,x.depth,0,ut,lt,null):e.texImage2D(W,H,St,ht,Dt,0,ut,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),G(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,W,it.__webglTexture,0,F(x)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,W,it.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(C,x,R){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){const U=x.depthTexture,W=U&&U.isDepthTexture?U.type:null,H=v(x.stencilBuffer,W),ut=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=F(x);G(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,H,x.width,x.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,H,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,H,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,C)}else{const U=x.textures;for(let W=0;W<U.length;W++){const H=U[W],ut=s.convert(H.format,H.colorSpace),lt=s.convert(H.type),St=M(H.internalFormat,ut,lt,H.colorSpace),gt=F(x);R&&G(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,St,x.width,x.height):G(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,St,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,St,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const U=i.get(x.depthTexture);U.__renderTarget=x,(!U.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const W=U.__webglTexture,H=F(x);if(x.depthTexture.format===ns)G(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(x.depthTexture.format===is)G(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Ot(C){const x=i.get(C),R=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const U=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),U){const W=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,U.removeEventListener("dispose",W)};U.addEventListener("dispose",W),x.__depthDisposeCallback=W}x.__boundDepthTexture=U}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");const U=C.texture.mipmaps;U&&U.length>0?Tt(x.__webglFramebuffer[0],C):Tt(x.__webglFramebuffer,C)}else if(R){x.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[U]),x.__webglDepthbuffer[U]===void 0)x.__webglDepthbuffer[U]=n.createRenderbuffer(),wt(x.__webglDepthbuffer[U],C,!1);else{const W=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[U];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,H)}}else{const U=C.texture.mipmaps;if(U&&U.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),wt(x.__webglDepthbuffer,C,!1);else{const W=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,H)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(C,x,R){const U=i.get(C);x!==void 0&&Mt(U.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&Ot(C)}function L(C){const x=C.texture,R=i.get(C),U=i.get(x);C.addEventListener("dispose",y);const W=C.textures,H=C.isWebGLCubeRenderTarget===!0,ut=W.length>1;if(ut||(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=x.version,o.memory.textures++),H){R.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){R.__webglFramebuffer[lt]=[];for(let St=0;St<x.mipmaps.length;St++)R.__webglFramebuffer[lt][St]=n.createFramebuffer()}else R.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){R.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)R.__webglFramebuffer[lt]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(ut)for(let lt=0,St=W.length;lt<St;lt++){const gt=i.get(W[lt]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&G(C)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let lt=0;lt<W.length;lt++){const St=W[lt];R.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[lt]);const gt=s.convert(St.format,St.colorSpace),it=s.convert(St.type),ht=M(St.internalFormat,gt,it,St.colorSpace,C.isXRRenderTarget===!0),Dt=F(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,ht,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,R.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(R.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),zt(n.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)Mt(R.__webglFramebuffer[lt][St],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St);else Mt(R.__webglFramebuffer[lt],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let lt=0,St=W.length;lt<St;lt++){const gt=W[lt],it=i.get(gt);let ht=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,it.__webglTexture),zt(ht,gt),Mt(R.__webglFramebuffer,C,gt,n.COLOR_ATTACHMENT0+lt,ht,0),m(gt)&&h(ht)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,U.__webglTexture),zt(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)Mt(R.__webglFramebuffer[St],C,x,n.COLOR_ATTACHMENT0,lt,St);else Mt(R.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,lt,0);m(x)&&h(lt),e.unbindTexture()}C.depthBuffer&&Ot(C)}function at(C){const x=C.textures;for(let R=0,U=x.length;R<U;R++){const W=x[R];if(m(W)){const H=E(C),ut=i.get(W).__webglTexture;e.bindTexture(H,ut),h(H),e.unbindTexture()}}}const tt=[],K=[];function j(C){if(C.samples>0){if(G(C)===!1){const x=C.textures,R=C.width,U=C.height;let W=n.COLOR_BUFFER_BIT;const H=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(C),lt=x.length>1;if(lt)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);const St=C.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);const it=i.get(x[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,R,U,0,0,R,U,W,n.NEAREST),l===!0&&(tt.length=0,K.length=0,tt.push(n.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(H),K.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);const it=i.get(x[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function F(C){return Math.min(r.maxSamples,C.samples)}function G(C){const x=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function et(C){const x=o.render.frame;u.get(C)!==x&&(u.set(C,x),C.update())}function Ut(C,x){const R=C.colorSpace,U=C.format,W=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||R!==xr&&R!==Qn&&(te.getTransfer(R)===re?(U!==xn||W!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),x}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=Z,this.setTexture3D=Q,this.setTextureCube=k,this.rebindTextures=Zt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=G}function Pv(n,t){function e(i,r=Qn){let s;const o=te.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qu)return n.BYTE;if(i===Yu)return n.SHORT;if(i===ts)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===ju)return n.RGB;if(i===xn)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===Pc)return n.RED;if(i===Lc)return n.RED_INTEGER;if(i===Qu)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===no||i===io||i===ro||i===so)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===no)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===no)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Va||i===ka||i===Ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ha)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wa||i===Xa||i===$a)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wa||i===Xa)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$a)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qa||i===Ya||i===Za||i===Ja||i===Ka||i===ja||i===Qa||i===tc||i===ec||i===nc||i===ic||i===rc||i===sc||i===oc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ya)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Za)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ja)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ja)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qa)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===cc||i===lc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ac)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===hc||i===fc||i===dc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===uc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`;class Iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new _h(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new oi({vertexShader:Lv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Co(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uv extends Er{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Iv,h={},E=e.getContextAttributes();let M=null,v=null;const A=[],w=[],y=new mt;let D=null;const b=new hn;b.viewport=new xe;const S=new hn;S.viewport=new xe;const P=[b,S],O=new em;let V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=A[J];return st===void 0&&(st=new na,A[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=A[J];return st===void 0&&(st=new na,A[J]=st),st.getGripSpace()},this.getHand=function(J){let st=A[J];return st===void 0&&(st=new na,A[J]=st),st.getHandSpace()};function X(J){const st=w.indexOf(J.inputSource);if(st===-1)return;const Mt=A[st];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,c||o),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function Z(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",Q);for(let J=0;J<A.length;J++){const st=w[J];st!==null&&(w[J]=null,A[J].disconnect(st))}V=null,Y=null,m.reset();for(const J in h)delete h[J];t.setRenderTarget(M),d=null,p=null,f=null,r=null,v=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,wt=null,Tt=null;E.depth&&(Tt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=E.stencil?is:ns,wt=E.stencil?es:Li);const Ot={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Ot),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Di(p.textureWidth,p.textureHeight,{format:xn,type:Ln,depthTexture:new gh(p.textureWidth,p.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,Mt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Di(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Gt.setContext(r),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let st=0;st<J.removed.length;st++){const Mt=J.removed[st],wt=w.indexOf(Mt);wt>=0&&(w[wt]=null,A[wt].disconnect(Mt))}for(let st=0;st<J.added.length;st++){const Mt=J.added[st];let wt=w.indexOf(Mt);if(wt===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=w.length){w.push(Mt),wt=Ot;break}else if(w[Ot]===null){w[Ot]=Mt,wt=Ot;break}if(wt===-1)break}const Tt=A[wt];Tt&&Tt.connect(Mt)}}const k=new N,nt=new N;function _t(J,st,Mt){k.setFromMatrixPosition(st.matrixWorld),nt.setFromMatrixPosition(Mt.matrixWorld);const wt=k.distanceTo(nt),Tt=st.projectionMatrix.elements,Ot=Mt.projectionMatrix.elements,Zt=Tt[14]/(Tt[10]-1),L=Tt[14]/(Tt[10]+1),at=(Tt[9]+1)/Tt[5],tt=(Tt[9]-1)/Tt[5],K=(Tt[8]-1)/Tt[0],j=(Ot[8]+1)/Ot[0],F=Zt*K,G=Zt*j,et=wt/(-K+j),Ut=et*-K;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ut),J.translateZ(et),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Tt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Lt=Zt+et,C=L+et,x=F-Ut,R=G+(wt-Ut),U=at*L/C*Lt,W=tt*L/C*Lt;J.projectionMatrix.makePerspective(x,R,U,W,Lt,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function vt(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let st=J.near,Mt=J.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),O.near=S.near=b.near=st,O.far=S.far=b.far=Mt,(V!==O.near||Y!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,Y=O.far),O.layers.mask=J.layers.mask|6,b.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;const wt=J.parent,Tt=O.cameras;vt(O,wt);for(let Ot=0;Ot<Tt.length;Ot++)vt(Tt[Ot],wt);Tt.length===2?_t(O,b,S):O.projectionMatrix.copy(b.projectionMatrix),zt(J,O,wt)};function zt(J,st,Mt){Mt===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=rs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(J){return h[J]};let Ht=null;function Yt(J,st){if(u=st.getViewerPose(c||o),_=st,u!==null){const Mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let wt=!1;Mt.length!==O.cameras.length&&(O.cameras.length=0,wt=!0);for(let L=0;L<Mt.length;L++){const at=Mt[L];let tt=null;if(d!==null)tt=d.getViewport(at);else{const j=f.getViewSubImage(p,at);tt=j.viewport,L===0&&(t.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(v))}let K=P[L];K===void 0&&(K=new hn,K.layers.enable(L),K.viewport=new xe,P[L]=K),K.matrix.fromArray(at.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(at.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(tt.x,tt.y,tt.width,tt.height),L===0&&(O.matrix.copy(K.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),wt===!0&&O.cameras.push(K)}const Tt=r.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=i.getBinding();const L=f.getDepthInformation(Mt[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Tt&&Tt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let L=0;L<Mt.length;L++){const at=Mt[L].camera;if(at){let tt=h[at];tt||(tt=new _h,h[at]=tt);const K=f.getCameraImage(at);tt.sourceTexture=K}}}}for(let Mt=0;Mt<A.length;Mt++){const wt=w[Mt],Tt=A[Mt];wt!==null&&Tt!==void 0&&Tt.update(wt,st,c||o)}Ht&&Ht(J,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),_=null}const Gt=new Rh;Gt.setAnimationLoop(Yt),this.setAnimationLoop=function(J){Ht=J},this.dispose=function(){}}}const vi=new Dn,Nv=new ce;function Fv(n,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,lh(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,E,M,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,v)):h.isMeshMatcapMaterial?(s(m,h),_(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),g(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,E,M):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===We&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===We&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const E=t.get(h),M=E.envMap,v=E.envMapRotation;M&&(m.envMap.value=M,vi.copy(v),vi.x*=-1,vi.y*=-1,vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(vi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,E,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*E,m.scale.value=M*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,E){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===We&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){const E=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ov(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const v=M.program;i.uniformBlockBinding(E,v)}function c(E,M){let v=r[E.id];v===void 0&&(_(E),v=u(E),r[E.id]=v,E.addEventListener("dispose",m));const A=M.program;i.updateUBOMapping(E,A);const w=t.render.frame;s[E.id]!==w&&(p(E),s[E.id]=w)}function u(E){const M=f();E.__bindingPointIndex=M;const v=n.createBuffer(),A=E.__size,w=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const M=r[E.id],v=E.uniforms,A=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,y=v.length;w<y;w++){const D=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,S=D.length;b<S;b++){const P=D[b];if(d(P,w,b,A)===!0){const O=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let X=0;X<V.length;X++){const Z=V[X],Q=g(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,O+Y,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,Y),Y+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,M,v,A){const w=E.value,y=M+"_"+v;if(A[y]===void 0)return typeof w=="number"||typeof w=="boolean"?A[y]=w:A[y]=w.clone(),!0;{const D=A[y];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[y]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function _(E){const M=E.uniforms;let v=0;const A=16;for(let y=0,D=M.length;y<D;y++){const b=Array.isArray(M[y])?M[y]:[M[y]];for(let S=0,P=b.length;S<P;S++){const O=b[S],V=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,X=V.length;Y<X;Y++){const Z=V[Y],Q=g(Z),k=v%A,nt=k%Q.boundary,_t=k+nt;v+=nt,_t!==0&&A-_t<Q.storage&&(v+=A-_t),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=Q.storage}}}const w=v%A;return w>0&&(v+=A-w),E.__size=v,E.__cache={},this}function g(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class Bv{constructor(t={}){const{canvas:e=Nd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,h=null;const E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=je;let w=0,y=0,D=null,b=-1,S=null;const P=new xe,O=new xe;let V=null;const Y=new Jt(0);let X=0,Z=e.width,Q=e.height,k=1,nt=null,_t=null;const vt=new xe(0,0,Z,Q),zt=new xe(0,0,Z,Q);let Ht=!1;const Yt=new Oc;let Gt=!1,J=!1;const st=new ce,Mt=new N,wt=new xe,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function Zt(){return D===null?k:1}let L=i;function at(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ac}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){const B="webgl2";if(L=at(B,T),L===null)throw at(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,K,j,F,G,et,Ut,Lt,C,x,R,U,W,H,ut,lt,St,gt,it,ht,Dt,Rt,ot,yt;function I(){tt=new Yg(L),tt.init(),Rt=new Pv(L,tt),K=new Vg(L,tt,t,Rt),j=new Rv(L,tt),K.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),F=new Kg(L),G=new mv,et=new Cv(L,tt,j,G,K,Rt,F),Ut=new Gg(v),Lt=new qg(v),C=new im(L),ot=new zg(L,C),x=new Zg(L,C,F,ot),R=new Qg(L,x,C,F),it=new jg(L,K,et),lt=new kg(G),U=new pv(v,Ut,Lt,tt,K,ot,lt),W=new Fv(v,G),H=new _v,ut=new Ev(tt),gt=new Bg(v,Ut,Lt,j,R,d,l),St=new Av(v,R,K),yt=new Ov(L,F,K,j),ht=new Hg(L,tt,F),Dt=new Jg(L,tt,F),F.programs=U.programs,v.capabilities=K,v.extensions=tt,v.properties=G,v.renderLists=H,v.shadowMap=St,v.state=j,v.info=F}I();const ct=new Uv(v,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(Z,Q,!1))},this.getSize=function(T){return T.set(Z,Q)},this.setSize=function(T,B,$=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,Q=B,e.width=Math.floor(T*k),e.height=Math.floor(B*k),$===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Z*k,Q*k).floor()},this.setDrawingBufferSize=function(T,B,$){Z=T,Q=B,k=$,e.width=Math.floor(T*$),e.height=Math.floor(B*$),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,B,$,q){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,B,$,q),j.viewport(P.copy(vt).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(zt)},this.setScissor=function(T,B,$,q){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,B,$,q),j.scissor(O.copy(zt).multiplyScalar(k).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(T){j.setScissorTest(Ht=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let q=0;if(T){let z=!1;if(D!==null){const pt=D.texture.format;z=pt===Ic||pt===Dc||pt===Lc}if(z){const pt=D.texture.type,Et=pt===Ln||pt===Li||pt===ts||pt===es||pt===Rc||pt===Cc,Ct=gt.getClearColor(),At=gt.getClearAlpha(),Ft=Ct.r,Bt=Ct.g,It=Ct.b;Et?(_[0]=Ft,_[1]=Bt,_[2]=It,_[3]=At,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=Ft,g[1]=Bt,g[2]=It,g[3]=At,L.clearBufferiv(L.COLOR,0,g))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT),$&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),gt.dispose(),H.dispose(),ut.dispose(),G.dispose(),Ut.dispose(),Lt.dispose(),R.dispose(),ot.dispose(),yt.dispose(),U.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Sn),ct.removeEventListener("sessionend",qc),hi.stop()};function ft(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=F.autoReset,B=St.enabled,$=St.autoUpdate,q=St.needsUpdate,z=St.type;I(),F.autoReset=T,St.enabled=B,St.autoUpdate=$,St.needsUpdate=q,St.type=z}function dt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function rt(T){const B=T.target;B.removeEventListener("dispose",rt),Pt(B)}function Pt(T){kt(T),G.remove(T)}function kt(T){const B=G.get(T).programs;B!==void 0&&(B.forEach(function($){U.releaseProgram($)}),T.isShaderMaterial&&U.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,q,z,pt){B===null&&(B=Tt);const Et=z.isMesh&&z.matrixWorld.determinant()<0,Ct=Gh(T,B,$,q,z);j.setMaterial(q,Et);let At=$.index,Ft=1;if(q.wireframe===!0){if(At=x.getWireframeAttribute($),At===void 0)return;Ft=2}const Bt=$.drawRange,It=$.attributes.position;let Kt=Bt.start*Ft,ie=(Bt.start+Bt.count)*Ft;pt!==null&&(Kt=Math.max(Kt,pt.start*Ft),ie=Math.min(ie,(pt.start+pt.count)*Ft)),At!==null?(Kt=Math.max(Kt,0),ie=Math.min(ie,At.count)):It!=null&&(Kt=Math.max(Kt,0),ie=Math.min(ie,It.count));const _e=ie-Kt;if(_e<0||_e===1/0)return;ot.setup(z,q,Ct,$,At);let fe,ae=ht;if(At!==null&&(fe=C.get(At),ae=Dt,ae.setIndex(fe)),z.isMesh)q.wireframe===!0?(j.setLineWidth(q.wireframeLinewidth*Zt()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(z.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),j.setLineWidth(Nt*Zt()),z.isLineSegments?ae.setMode(L.LINES):z.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else z.isPoints?ae.setMode(L.POINTS):z.isSprite&&ae.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Nt=z._multiDrawStarts,pe=z._multiDrawCounts,Qt=z._multiDrawCount,Ye=At?C.get(At).bytesPerElement:1,Bi=G.get(q).currentProgram.getUniforms();for(let Ze=0;Ze<Qt;Ze++)Bi.setValue(L,"_gl_DrawID",Ze),ae.render(Nt[Ze]/Ye,pe[Ze])}else if(z.isInstancedMesh)ae.renderInstances(Kt,_e,z.count);else if($.isInstancedBufferGeometry){const Nt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,pe=Math.min($.instanceCount,Nt);ae.renderInstances(Kt,_e,pe)}else ae.render(Kt,_e)};function le(T,B,$){T.transparent===!0&&T.side===en&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,xs(T,B,$),T.side=si,T.needsUpdate=!0,xs(T,B,$),T.side=en):xs(T,B,$)}this.compile=function(T,B,$=null){$===null&&($=T),h=ut.get($),h.init(B),M.push(h),$.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),T!==$&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pt=z.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Ct=pt[Et];le(Ct,$,z),q.add(Ct)}else le(pt,$,z),q.add(pt)}),h=M.pop(),q},this.compileAsync=function(T,B,$=null){const q=this.compile(T,B,$);return new Promise(z=>{function pt(){if(q.forEach(function(Et){G.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){z(T);return}setTimeout(pt,10)}tt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ee=null;function Nn(T){ee&&ee(T)}function Sn(){hi.stop()}function qc(){hi.start()}const hi=new Rh;hi.setAnimationLoop(Nn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(T){ee=T,ct.setAnimationLoop(T),T===null?hi.stop():hi.start()},ct.addEventListener("sessionstart",Sn),ct.addEventListener("sessionend",qc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,D),h=ut.get(T,M.length),h.init(B),M.push(h),st.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Yt.setFromProjectionMatrix(st,An,B.reversedDepth),J=this.localClippingEnabled,Gt=lt.init(this.clippingPlanes,J),m=H.get(T,E.length),m.init(),E.push(m),ct.enabled===!0&&ct.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&Do(pt,B,-1/0,v.sortObjects)}Do(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,_t),Ot=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ot&&gt.addToRenderList(m,T),this.info.render.frame++,Gt===!0&&lt.beginShadows();const $=h.state.shadowsArray;St.render($,T,B),Gt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,z=m.transmissive;if(h.setupLights(),B.isArrayCamera){const pt=B.cameras;if(z.length>0)for(let Et=0,Ct=pt.length;Et<Ct;Et++){const At=pt[Et];Zc(q,z,T,At)}Ot&&gt.render(T);for(let Et=0,Ct=pt.length;Et<Ct;Et++){const At=pt[Et];Yc(m,T,At,At.viewport)}}else z.length>0&&Zc(q,z,T,B),Ot&&gt.render(T),Yc(m,T,B);D!==null&&y===0&&(et.updateMultisampleRenderTarget(D),et.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(v,T,B),ot.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(h=M[M.length-1],Gt===!0&&lt.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Do(T,B,$,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Yt.intersectsSprite(T)){q&&wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);const Et=R.update(T),Ct=T.material;Ct.visible&&m.push(T,Et,Ct,$,wt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Yt.intersectsObject(T))){const Et=R.update(T),Ct=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),wt.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),wt.copy(Et.boundingSphere.center)),wt.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(Ct)){const At=Et.groups;for(let Ft=0,Bt=At.length;Ft<Bt;Ft++){const It=At[Ft],Kt=Ct[It.materialIndex];Kt&&Kt.visible&&m.push(T,Et,Kt,$,wt.z,It)}}else Ct.visible&&m.push(T,Et,Ct,$,wt.z,null)}}const pt=T.children;for(let Et=0,Ct=pt.length;Et<Ct;Et++)Do(pt[Et],B,$,q)}function Yc(T,B,$,q){const z=T.opaque,pt=T.transmissive,Et=T.transparent;h.setupLightsView($),Gt===!0&&lt.setGlobalState(v.clippingPlanes,$),q&&j.viewport(P.copy(q)),z.length>0&&vs(z,B,$),pt.length>0&&vs(pt,B,$),Et.length>0&&vs(Et,B,$),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Zc(T,B,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new Di(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?ps:Ln,minFilter:Ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const pt=h.state.transmissionRenderTarget[q.id],Et=q.viewport||P;pt.setSize(Et.z*v.transmissionResolutionScale,Et.w*v.transmissionResolutionScale);const Ct=v.getRenderTarget(),At=v.getActiveCubeFace(),Ft=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(Y),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Ot&&gt.render($);const Bt=v.toneMapping;v.toneMapping=ni;const It=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),Gt===!0&&lt.setGlobalState(v.clippingPlanes,q),vs(T,$,q),et.updateMultisampleRenderTarget(pt),et.updateRenderTargetMipmap(pt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ie=0,_e=B.length;ie<_e;ie++){const fe=B[ie],ae=fe.object,Nt=fe.geometry,pe=fe.material,Qt=fe.group;if(pe.side===en&&ae.layers.test(q.layers)){const Ye=pe.side;pe.side=We,pe.needsUpdate=!0,Jc(ae,$,q,Nt,pe,Qt),pe.side=Ye,pe.needsUpdate=!0,Kt=!0}}Kt===!0&&(et.updateMultisampleRenderTarget(pt),et.updateRenderTargetMipmap(pt))}v.setRenderTarget(Ct,At,Ft),v.setClearColor(Y,X),It!==void 0&&(q.viewport=It),v.toneMapping=Bt}function vs(T,B,$){const q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,pt=T.length;z<pt;z++){const Et=T[z],Ct=Et.object,At=Et.geometry,Ft=Et.group;let Bt=Et.material;Bt.allowOverride===!0&&q!==null&&(Bt=q),Ct.layers.test($.layers)&&Jc(Ct,B,$,At,Bt,Ft)}}function Jc(T,B,$,q,z,pt){T.onBeforeRender(v,B,$,q,z,pt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(v,B,$,q,T,pt),z.transparent===!0&&z.side===en&&z.forceSinglePass===!1?(z.side=We,z.needsUpdate=!0,v.renderBufferDirect($,B,q,z,T,pt),z.side=si,z.needsUpdate=!0,v.renderBufferDirect($,B,q,z,T,pt),z.side=en):v.renderBufferDirect($,B,q,z,T,pt),T.onAfterRender(v,B,$,q,z,pt)}function xs(T,B,$){B.isScene!==!0&&(B=Tt);const q=G.get(T),z=h.state.lights,pt=h.state.shadowsArray,Et=z.state.version,Ct=U.getParameters(T,z.state,pt,B,$),At=U.getProgramCacheKey(Ct);let Ft=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?Lt:Ut).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",rt),Ft=new Map,q.programs=Ft);let Bt=Ft.get(At);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===Et)return jc(T,Ct),Bt}else Ct.uniforms=U.getUniforms(T),T.onBeforeCompile(Ct,v),Bt=U.acquireProgram(Ct,At),Ft.set(At,Bt),q.uniforms=Ct.uniforms;const It=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=lt.uniform),jc(T,Ct),q.needsLights=Xh(T),q.lightsStateVersion=Et,q.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function Kc(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=oo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function jc(T,B){const $=G.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Gh(T,B,$,q,z){B.isScene!==!0&&(B=Tt),et.resetTextureUnits();const pt=B.fog,Et=q.isMeshStandardMaterial?B.environment:null,Ct=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xr,At=(q.isMeshStandardMaterial?Lt:Ut).get(q.envMap||Et),Ft=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Bt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!$.morphAttributes.position,Kt=!!$.morphAttributes.normal,ie=!!$.morphAttributes.color;let _e=ni;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_e=v.toneMapping);const fe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ae=fe!==void 0?fe.length:0,Nt=G.get(q),pe=h.state.lights;if(Gt===!0&&(J===!0||T!==S)){const Be=T===S&&q.id===b;lt.setState(q,T,Be)}let Qt=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==pe.state.version||Nt.outputColorSpace!==Ct||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==At||q.fog===!0&&Nt.fog!==pt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==lt.numPlanes||Nt.numIntersection!==lt.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==Bt||Nt.morphTargets!==It||Nt.morphNormals!==Kt||Nt.morphColors!==ie||Nt.toneMapping!==_e||Nt.morphTargetsCount!==ae)&&(Qt=!0):(Qt=!0,Nt.__version=q.version);let Ye=Nt.currentProgram;Qt===!0&&(Ye=xs(q,B,z));let Bi=!1,Ze=!1,Cr=!1;const me=Ye.getUniforms(),on=Nt.uniforms;if(j.useProgram(Ye.program)&&(Bi=!0,Ze=!0,Cr=!0),q.id!==b&&(b=q.id,Ze=!0),Bi||S!==T){j.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),me.setValue(L,"projectionMatrix",T.projectionMatrix),me.setValue(L,"viewMatrix",T.matrixWorldInverse);const $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(L,Mt.setFromMatrixPosition(T.matrixWorld)),K.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Ze=!0,Cr=!0)}if(z.isSkinnedMesh){me.setOptional(L,z,"bindMatrix"),me.setOptional(L,z,"bindMatrixInverse");const Be=z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),me.setValue(L,"boneTexture",Be.boneTexture,et))}z.isBatchedMesh&&(me.setOptional(L,z,"batchingTexture"),me.setValue(L,"batchingTexture",z._matricesTexture,et),me.setOptional(L,z,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",z._indirectTexture,et),me.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",z._colorsTexture,et));const an=$.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&it.update(z,$,Ye),(Ze||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,me.setValue(L,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(on.envMap.value=At,on.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(on.envMapIntensity.value=B.environmentIntensity),Ze&&(me.setValue(L,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Wh(on,Cr),pt&&q.fog===!0&&W.refreshFogUniforms(on,pt),W.refreshMaterialUniforms(on,q,k,Q,h.state.transmissionRenderTarget[T.id]),oo.upload(L,Kc(Nt),on,et)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(oo.upload(L,Kc(Nt),on,et),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(L,"center",z.center),me.setValue(L,"modelViewMatrix",z.modelViewMatrix),me.setValue(L,"normalMatrix",z.normalMatrix),me.setValue(L,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Be=q.uniformsGroups;for(let $e=0,Io=Be.length;$e<Io;$e++){const fi=Be[$e];yt.update(fi,Ye),yt.bind(fi,Ye)}}return Ye}function Wh(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Xh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,B,$){const q=G.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),G.get(T.texture).__webglTexture=B,G.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const $=G.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};const $h=L.createFramebuffer();this.setRenderTarget=function(T,B=0,$=0){D=T,w=B,y=$;let q=!0,z=null,pt=!1,Et=!1;if(T){const At=G.get(T);if(At.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)et.setupRenderTarget(T);else if(At.__hasExternalTextures)et.rebindTextures(T,G.get(T.texture).__webglTexture,G.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const It=T.depthTexture;if(At.__boundDepthTexture!==It){if(It!==null&&G.has(It)&&(T.width!==It.image.width||T.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(T)}}const Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Et=!0);const Bt=G.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?z=Bt[B][$]:z=Bt[B],pt=!0):T.samples>0&&et.useMultisampledRTT(T)===!1?z=G.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[$]:z=Bt,P.copy(T.viewport),O.copy(T.scissor),V=T.scissorTest}else P.copy(vt).multiplyScalar(k).floor(),O.copy(zt).multiplyScalar(k).floor(),V=Ht;if($!==0&&(z=$h),j.bindFramebuffer(L.FRAMEBUFFER,z)&&q&&j.drawBuffers(T,z),j.viewport(P),j.scissor(O),j.setScissorTest(V),pt){const At=G.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,$)}else if(Et){const At=B;for(let Ft=0;Ft<T.textures.length;Ft++){const Bt=G.get(T.textures[Ft]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ft,Bt.__webglTexture,$,At)}}else if(T!==null&&$!==0){const At=G.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,At.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(T,B,$,q,z,pt,Et,Ct=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=G.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At){j.bindFramebuffer(L.FRAMEBUFFER,At);try{const Ft=T.textures[Ct],Bt=Ft.format,It=Ft.type;if(!K.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&$>=0&&$<=T.height-z&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(B,$,q,z,Rt.convert(Bt),Rt.convert(It),pt))}finally{const Ft=D!==null?G.get(D).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,q,z,pt,Et,Ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=G.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At)if(B>=0&&B<=T.width-q&&$>=0&&$<=T.height-z){j.bindFramebuffer(L.FRAMEBUFFER,At);const Ft=T.textures[Ct],Bt=Ft.format,It=Ft.type;if(!K.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(B,$,q,z,Rt.convert(Bt),Rt.convert(It),0);const ie=D!==null?G.get(D).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,ie);const _e=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Fd(L,_e,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(Kt),L.deleteSync(_e),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){const q=Math.pow(2,-$),z=Math.floor(T.image.width*q),pt=Math.floor(T.image.height*q),Et=B!==null?B.x:0,Ct=B!==null?B.y:0;et.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Et,Ct,z,pt),j.unbindTexture()};const qh=L.createFramebuffer(),Yh=L.createFramebuffer();this.copyTextureToTexture=function(T,B,$=null,q=null,z=0,pt=null){pt===null&&(z!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=z,z=0):pt=0);let Et,Ct,At,Ft,Bt,It,Kt,ie,_e;const fe=T.isCompressedTexture?T.mipmaps[pt]:T.image;if($!==null)Et=$.max.x-$.min.x,Ct=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,Ft=$.min.x,Bt=$.min.y,It=$.isBox3?$.min.z:0;else{const an=Math.pow(2,-z);Et=Math.floor(fe.width*an),Ct=Math.floor(fe.height*an),T.isDataArrayTexture?At=fe.depth:T.isData3DTexture?At=Math.floor(fe.depth*an):At=1,Ft=0,Bt=0,It=0}q!==null?(Kt=q.x,ie=q.y,_e=q.z):(Kt=0,ie=0,_e=0);const ae=Rt.convert(B.format),Nt=Rt.convert(B.type);let pe;B.isData3DTexture?(et.setTexture3D(B,0),pe=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(et.setTexture2DArray(B,0),pe=L.TEXTURE_2D_ARRAY):(et.setTexture2D(B,0),pe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const Qt=L.getParameter(L.UNPACK_ROW_LENGTH),Ye=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Bi=L.getParameter(L.UNPACK_SKIP_PIXELS),Ze=L.getParameter(L.UNPACK_SKIP_ROWS),Cr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,It);const me=T.isDataArrayTexture||T.isData3DTexture,on=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const an=G.get(T),Be=G.get(B),$e=G.get(an.__renderTarget),Io=G.get(Be.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,$e.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Io.__webglFramebuffer);for(let fi=0;fi<At;fi++)me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G.get(T).__webglTexture,z,It+fi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,G.get(B).__webglTexture,pt,_e+fi)),L.blitFramebuffer(Ft,Bt,Et,Ct,Kt,ie,Et,Ct,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||G.has(T)){const an=G.get(T),Be=G.get(B);j.bindFramebuffer(L.READ_FRAMEBUFFER,qh),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yh);for(let $e=0;$e<At;$e++)me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,z,It+$e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,z),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,pt,_e+$e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,pt),z!==0?L.blitFramebuffer(Ft,Bt,Et,Ct,Kt,ie,Et,Ct,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(pe,pt,Kt,ie,_e+$e,Ft,Bt,Et,Ct):L.copyTexSubImage2D(pe,pt,Kt,ie,Ft,Bt,Et,Ct);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(pe,pt,Kt,ie,_e,Et,Ct,At,ae,Nt,fe.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(pe,pt,Kt,ie,_e,Et,Ct,At,ae,fe.data):L.texSubImage3D(pe,pt,Kt,ie,_e,Et,Ct,At,ae,Nt,fe):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pt,Kt,ie,Et,Ct,ae,Nt,fe.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pt,Kt,ie,fe.width,fe.height,ae,fe.data):L.texSubImage2D(L.TEXTURE_2D,pt,Kt,ie,Et,Ct,ae,Nt,fe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ye),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Cr),pt===0&&B.generateMipmaps&&L.generateMipmap(pe),j.unbindTexture()},this.initRenderTarget=function(T){G.get(T).__webglFramebuffer===void 0&&et.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?et.setTextureCube(T,0):T.isData3DTexture?et.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?et.setTexture2DArray(T,0):et.setTexture2D(T,0),j.unbindTexture()},this.resetState=function(){w=0,y=0,D=null,j.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}function zv(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ie;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const f=[];for(let p=0;p<n.length;++p){const d=n[p].index;for(let _=0;_<d.count;++_)f.push(d.getX(_)+u);u+=n[p].attributes.position.count}l.setIndex(f)}for(const u in s){const f=Mu(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){const d=[];for(let g=0;g<o[u].length;++g)d.push(o[u][g][p]);const _=Mu(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Mu(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Xe(o,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let p=0,d=u.count;p<d;p++)for(let _=0;_<e;_++){const g=u.getComponent(p,_);a.setComponent(p+f,_,g)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const jt=Math.PI,wi=2*jt,de=16760144,ue=11625522,ve=2437201,Fe=14889542,be=16772546;function hr(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const Hv=new us({vertexColors:!0,roughness:.77,side:en}),Vv=new Xn({vertexColors:!0,side:en}),kv=new us({vertexColors:!0,roughness:.29,metalness:.32,side:en});function Gv(){const n=document.createElement("canvas");n.width=128,n.height=1024;const t=n.getContext("2d"),e=hr(910),i=t.createLinearGradient(0,0,128,0);for(const[s,o]of[[0,151],[.04,219],[.19,244],[.62,255],[.96,223],[1,162]])i.addColorStop(s,`rgb(${o},${o},${o})`);t.fillStyle=i,t.fillRect(0,0,128,1024);for(let s=0;s<13e3;s++)t.fillStyle=e()<.5?"#5e190814":"#ffffff66",t.fillRect(e()*128,e()*1024,.7+e()*1.6,1+e()*6);for(let s=0;s<1024;s+=9)t.fillStyle="#46182788",t.fillRect(4,s,2,6),t.fillRect(122,s,2,6),t.fillStyle="#ffefd8dd",t.fillRect(5,s,2,5),t.fillRect(121,s,2,5);for(const s of[180,244,775,838])t.fillStyle="#aa7355",t.fillRect(0,s-1,128,3),t.fillStyle="#fff3bc",t.fillRect(0,s+1,128,1);const r=new mh(n);return r.colorSpace=je,r.anisotropy=4,new us({map:r,vertexColors:!0,roughness:.92})}let Ih;const Js=(...n)=>new N(...n);function ai(){const n=[[],[],[],[]],t=new Ge;function e(c,u,f,p,d,_=0,g=0,m=0,h=!1){const E=c.index?c.toNonIndexed():c,M=h===3?3:h?1:u===de||u===ue?2:0;M!==3&&E.deleteAttribute("uv"),E.rotateX(_).rotateY(g).rotateZ(m).translate(f,p,d);const v=new Jt(u),A=new Float32Array(3*E.attributes.position.count);for(let w=0;w<A.length;w+=3)v.toArray(A,w);E.setAttribute("color",new Xe(A,3)),n[M].push(E)}const i=(c,u,f,p,d,_,g,...m)=>e(new dn(d,_,g),c,u,f,p,...m),r=(c,u,f,p,d,_,g,m=12,...h)=>e(new Cn(d,_,g,m),c,u,f,p,...h),s=(c,u,f,p,d,_,g,m=12,...h)=>e(new Oi(1,m,m/2).scale(d,_,g),c,u,f,p,...h),o=(c,u,f,p,d,_,...g)=>e(new wn(d,_,6,48),c,u,f,p,...g);function a(c,u,f,p=ve){const d=Js(...u).sub(Js(...c)),_=Js(...c).addScaledVector(d,.5),g=new Cn(f,f,d.length(),6);e(g.applyQuaternion(new br().setFromUnitVectors(Js(0,1,0),d.normalize())),p,..._.toArray())}function l(){const c=[Hv,Vv,kv,Ih];for(const[u,f]of n.entries())f.length&&t.add(new ke(zv(f),c[u]));return t}return{add:e,group:t,box:i,cyl:r,oval:s,ring:o,cable:a,finish:l}}let _a;function gs(n,t,e=.8){if(!_a){const r=document.createElement("canvas");r.width=r.height=128;const s=r.getContext("2d"),o=s.createRadialGradient(64,64,0,64,64,64);for(const[a,l]of[[0,1],[.14,.67],[.36,.26],[.69,.06],[1,0]])o.addColorStop(a,"rgba(255,255,255,"+l+")");s.fillStyle=o,s.fillRect(0,0,128,128),_a=new mh(r)}const i=new lp(new fh({map:_a,color:n,opacity:e,blending:fo,transparent:!0,depthWrite:!1}));return i.scale.setScalar(t),i}function _n(n,t,e,i,r,s=16749355){const o=gs(s,r);return o.position.set(t,e,i),n.add(o),o}function Wv(){Ih??=Gv();const{add:n,group:t,box:e,cyl:i,oval:r,ring:s,cable:o,finish:a}=ai(),l=[];for(let c=0;c<16;c++){const u=new Oi(1,5,40,c*jt/8,jt/8),f=u.attributes.position;for(let p=0;p<f.count;p++){const d=1+.024*Math.sin(p%6*jt/5);f.setXYZ(p,f.getX(p)*d,f.getY(p),f.getZ(p)*d)}u.computeVertexNormals(),n(u.scale(1.44,3.51,1.42),[16728386,13834546,be,16767648][c%4],0,.54,0,jt/2,0,0,3)}for(const c of[-3.33,-2.89,-2.06,0,2.06,2.89,3.33]){const u=1.45*Math.sqrt(1-(c/3.51)**2);s(ve,0,.54,c,u,.065),s(de,0,.54,c,u+.042,.04);for(let f=0;f<12;f++){const p=f*jt/6;r(de,Math.sin(p)*(u+.07),.54+Math.cos(p)*(u+.07),c,.062,.062,.058,8)}}for(const c of[-1,1]){r(ue,0,.54,c*3.38,.48,.48,.24),s(de,0,.54,c*3.46,.45,.06),i(ve,0,.54,c*3.63,.15,.3,.25,12,c*jt/2),r(16772752,0,.54,c*3.8,.14,.14,.14,12,0,0,0,!0),_n(t,0,.54,c*3.93,1.25),i(ve,c*1.45,.54,0,.57,.57,.13,32,0,0,jt/2),s(de,c*1.53,.54,0,.55,.046,0,jt/2),s(ue,c*1.535,.54,0,.45,.013,0,jt/2);for(let _=0;_<24;_++){const g=_*wi/24;e(de,c*1.545,.54+.476*Math.cos(g),.476*Math.sin(g),.026,_%3?.043:.098,.017,g)}for(let _=0;_<4;_++){const g=_*jt/2+jt/4;i(5694719,c*1.55,.54+.22*Math.cos(g),.22*Math.sin(g),0,.102,.32,4,g)}for(let _=0;_<4;_++){const g=_*jt/2;i(be,c*1.54,.54+.28*Math.cos(g),.28*Math.sin(g),0,.16,.53,4,g)}r(de,c*1.59,.54,0,.09,.13,.13),r(9240575,c*1.678,.54,0,.034,.072,.072,12,0,0,0,!0),_n(t,c*1.73,.54,0,.69,5242879);const u=_=>[c*(1.37-.25*_*_),-.088-.23*Math.abs(Math.sin(jt*_)),_*2.06];for(let _=-10;_<10;_++){const g=u(_/10);o(g,u((_+1)/10),.012,ue),_%2&&(r(16770188,...g,.037,.044,.037,8,0,0,0,!0),_%5===0&&_n(t,...g,.5))}for(const _ of[-2.06,0,2.06]){const g=1.45*Math.sqrt(1-(_/3.51)**2);o([c*g*.86,.54-g*.5,_],[c*.56,-1.55,_*.65],.027),o([c*g*.86,.54-g*.5,_],[c*.56,-1.55,0],.014,ue)}e(Fe,c*1.47,-1.58,.46,2.45,.12,.93,0,-c*.22,c*.12),e(de,c*1.47,-1.55,0,2.45,.1,.085,0,-c*.22,c*.12),e(be,c*2.39,-1.45,.65,.23,.14,.88,0,-c*.22,c*.12),o([c*.6,-2.02,.35],[c*2,-1.49,.55],.05,de);const f=c*1.86;i(ve,f,-1.4,.38,.31,.31,1.32,14,jt/2);for(const _ of[-.27,.55,1.05])s(de,f,-1.4,_,.31,.05);for(let _=0;_<9;_++){const g=_*wi/9;e(ue,f+.307*Math.cos(g),-1.4+.307*Math.sin(g),.815,.048,.069,.38,0,0,g),e(4555150,f+.305*Math.cos(g),-1.4+.305*Math.sin(g),.157,.026,.103,.45,0,0,g)}i(7143423,f,-1.4,1.09,.25,.25,.04,12,jt/2,0,0,!0),_n(t,f,-1.4,1.25,1.52,4451071);const p=ai();for(let _=0;_<3;_++){const g=_*wi/3;p.oval(6759991,.43*Math.sin(g),.43*Math.cos(g),0,.105,.46,.059,10,0,.3,-g),p.box(de,.795*Math.sin(g),.795*Math.cos(g),0,.118,.094,.093,0,0,-g)}p.oval(de,0,0,-.06,.17,.17,.2);const d=p.finish();d.position.set(f,-1.4,-.43),t.add(d),l.push(d)}for(let c=0;c<4;c++){const u=c*jt/2;for(const[f,p,d,_,g,m]of[[ve,1.26,2.96,1.58,1.04,.105],[Fe,1.3,2.96,1.4,1.09,.125],[de,1.74,3.16,.12,1.12,.147]]){const h=new dn(m,_,g);n(h.rotateX(.48).translate(0,p,d).rotateZ(u),f,0,.54,0)}for(const f of[-1,1]){const p=new dn(.159,1.41,.05).translate(0,0,f*.527);n(p.rotateX(.48).translate(0,1.3,2.96).rotateZ(u),de,0,.54,0)}for(const f of[-.64,.64]){const p=new dn(.143,.245,.245);n(p.rotateX(f).translate(0,1.3,2.96).rotateZ(u),be,0,.54,0)}}r(4793145,0,-1.78,0,.71,.6,2,24);for(let c=0;c<4;c++){const u=1-c*.066;r(c%2?9716010:ue,0,-1.78-c*.125,0,.74*u,.175,2.05*u,24)}r(ve,0,-1.61,0,.78,.18,2.11,24),r(de,0,-1.54,0,.79,.11,2.14,24),e(8073254,0,-1.25,.15,1.04,.73,2.16),e(ve,0,-.94,.15,1.26,.17,2.43);for(const c of[-1,1]){for(let u=-2;u<=2;u++)e(16764502,c*.53,-1.26,u*.408+.15,.05,.39,.295,0,0,0,!0),e(de,c*.57,-1.25,u*.408+.33,.07,.62,.047),e(ue,c*.565,-1.21,u*.408+.15,.025,.029,.32),r(de,c*.71,-1.84,u*.48,.055,.073,.073,8);for(let u=-1;u<=1;u++)e(16765527,u*.3,-1.27,.15+c*1.09,.21,.37,.07,0,0,0,!0);_n(t,c*.62,-1.26,.14,2);for(let u=0;u<6;u++){const f=c*.7*Math.sin((u+1)*jt/7),p=-1.78+u*.71;i(de,f,-1.41,p,.024,.024,.31,6),o([f,-1.26,p],[c*.7*Math.sin((u+2)*jt/7),-1.26,p+.7],.027,de)}i(de,0,-1.27,c*1.91,.04,.04,.67),r(16773017,0,-.94,c*1.91,.13,.17,.13,10,0,0,0,!0),_n(t,0,-.94,c*1.91,1.3)}return{ship:a(),spinners:l}}function Xv(){const{group:n,oval:t,cyl:e,box:i,finish:r}=ai();t(16761651,0,0,0,.27,.245,.38,16),t(be,0,-.053,-.123,.239,.207,.29,16),e(16737840,0,.02,-.44,0,.087,.17,8,-jt/2);const s=[];for(const o of[-1,1]){t(ve,o*.167,.07,-.267,.044,.054,.044,8),t(15696937,.1*o,.05,.37,.095,.044,.28,10,-.37,o*.33);const a=ai();for(let c=0;c<3;c++)a.oval(c===0?be:de,o*(.26-c*.04),0,(c-1)*.125,.37-c*.056,.055,.105,10,0,-o*.23);const l=a.finish();l.position.set(o*.19,.025,0),n.add(l),s.push(l)}return i(Fe,0,.012,-.11,.56,.41,.082),i(be,0,.05,.35,.36,.225,.059),i(Fe,0,.05,.387,.081,.081,.02,0,0,jt/4),{bird:r(),wings:s}}function va(n,t){const e=hr(n),{add:i,group:r,box:s,cyl:o,oval:a,ring:l,cable:c,finish:u}=ai(),f=hr(n+777),p=[4470616,3421011,6701913,8803686];o(p[0],0,-1.85,0,3.7,.6,3.9,11);for(let g=0;g<28;g++){const m=wi*g/28,h=3.37*Math.cos(m),E=3.37*Math.sin(m),M=1.2+e()*2.9;o(p[g%4],h*.89,-M*.5,E*.89,.65+e()*.66,.15,M,5,.31*Math.sin(m),0,-.31*Math.cos(m)),a(g%2?3698801:3310713,h,.01,E,.9,.28,.79,8)}o(5342814,0,.03,0,3.63,3.8,.29,14);for(let g=0;g<18;g++){const m=g*2.4,h=3.96,E=.35+f()**2*2,M=Math.cos(m)*h,v=Math.sin(m)*h;o(g%3?1594197:3308144,M,-E*.42,v,.22,.008,E,5);for(let A=0;A<4;A++){const w=f();a(A%2?3438176:2974040,M+.15*Math.sin(A),-.72*E*w,v+.13*Math.cos(A),.18,.23,.145,6)}}for(let g=0;g<17;g++){const m=wi*e(),h=2+e()*2;i(new wo(.09+e()*.44),p[g%4],Math.cos(m)*h,-2-e()*3,Math.sin(m)*h,m,m)}function d(g,m,h,E){a(3233097,g+.08,.18,m+.08,h*.98,.022,h*.78,10),s(be,g,.13+h*.49,m,h*1.35,h,h);for(const v of[-1,1])s(E%2?ve:Fe,g,.13+h*1.25,m+v*.33*h,h*1.6,.14*h,.98*h,v*.7);s(ue,g+.41*h,.13+1.46*h,m,.19*h,.69*h,.2*h),s(ve,g+.41*h,.13+1.8*h,m,.26*h,.091*h,.27*h),s(8665155,g,.13+.32*h,m+.524*h,.28*h,.64*h,.046),s(ve,g,.13+.68*h,m+.59*h,.46*h,.071*h,.23*h),s(ue,g,.13+.98*h,m+.51*h,1.35*h,.086*h,.072*h);for(const v of[-1,1])s(ue,g+v*.63*h,.13+.52*h,m+.5*h,.086*h,h,.092*h),s(ue,g+v*.4*h,.13+.245*h,m+.54*h,.31*h,.064*h,.12*h);for(const v of[-1,1])s(16763736,g+v*.39*h,.13+h*.5,m+.51*h,.21*h,.44*h,.05,0,0,0,!0),s(ue,g+v*.39*h,.13+h*.54,m+.54*h,.25*h,.034*h,.02),s(ue,g+v*.39*h,.13+h*.49,m+.54*h,.027*h,.5*h,.02);o(de,g,.13+.39*h,m+.59*h,.033,.033,.05,6,jt/2);for(const v of[-1,1])s(13989957,g+v*.681*h,.13+1.26*h,m,.033*h,.88*h,.88*h,jt/4);s(16763736,g-.68*h,.13+h*.51,m,.05,.4*h,.32*h,0,0,0,!0)}for(let g=0;g<21;g++){const m=wi*e(),h=2.74+e()*.97;if(Math.sin(m)>.45&&g%3)continue;const E=Math.cos(m)*h,M=Math.sin(m)*h,v=.58+e()*1.36;o(ue,E,.32,M,.067,.082,.53,5);for(let A=0;A<3;A++)o([1197146,1400935,2590583][A],E,v*(.38+A*.21)+.26,M,0,(.28-A*.037)*v,.71*v,7)}for(let g=0;g<6;g++)d(Math.sin(g*1.04)*2.29,Math.cos(g*1.04)*1.96,.62+e()*.54,g);if(t==="beacon"){for(let M=0;M<5;M++)o(M%2?Fe:be,0,.64+M*.913,0,.96-M*.08,1.04-M*.08,.92,20),l(M%2?ue:16766892,0,.186+M*.913,0,1.04-M*.08,.021,jt/2);for(let M=0;M<8;M++){const v=M*jt/4;l(ve,.88*Math.sin(v),2.38,.88*Math.cos(v),.126,.035,0,v),a(16761688,.88*Math.sin(v),2.38,.88*Math.cos(v),.109,.109,.109,8,0,0,0,!0)}o(ve,0,4.83,0,1.02,.78,.27,20),o(16767840,0,5.59,0,.58,.58,1.23,16,0,0,0,!0);for(let M=0;M<16;M++){const v=wi*M/16;o(ve,Math.sin(v)*.97,5.15,Math.cos(v)*.97,.022,.022,.48,5),M%2&&o(ue,Math.sin(v)*.62,5.54,Math.cos(v)*.62,.049,.049,1.31,6)}l(ve,0,5.38,0,.97,.036,jt/2),o(Fe,0,6.51,0,.16,.94,.77,16),o(de,0,7.19,0,.027,.06,.72,8),s(Fe,.42,7.4,0,.91,.41,.045);for(let M=0;M<3;M++)s(16762704,0,M*1.36+.96,1-M*.12,.27,.55,.1,0,0,0,!0);_n(r,0,5.6,.86,5.7),_n(r,-.68,5.6,.59,3.6);const g=new Ao(1.46,11,22,1,!0),m=g.attributes.position,h=[];for(let M=0;M<m.count;M++)h.push(1,.82,.4,m.getY(M)>0?.14:0);g.setAttribute("color",new he(h,4));const E=new ke(g.rotateZ(Math.PI/2).translate(5.5,0,0),new Xn({vertexColors:!0,transparent:!0,depthWrite:!1,blending:fo}));E.name="beam",E.position.y=5.6,r.add(E)}else if(t==="grove")for(let g=0;g<7;g++){const m=g*jt/3,h=g===6?6:2.12+e()*2.14,E=g===6?0:Math.cos(m)*1.8,M=g===6?0:Math.sin(m)*1.38;o(ue,E,h*.47,M,.19,.31,h,7),a(9250894,E,h,M,1.16,1.53,1.16,10);for(let v=0;v<18;v++){const A=2.4*v,w=(v-8)/9,y=Math.sqrt(1-w*w),D=[9447248,14893671,16746096,16760176][Math.min(3,Math.floor((w+1)*1.6+f()*.88))],b=Math.cos(A),S=Math.sin(A),P=E+b*y,O=h+w*1.35,V=M+S*y;a(D,P,O,V,.58+f()*.24,.52+f()*.31,.64,7);for(let Y=0;Y<6;Y++){const X=(f()-.5)*1.08,Z=(f()-.36)*.85,Q=.12+f()*.16,k=[12858450,16740720,16755587,16768918][Math.min(3,Math.floor((w+1)*1.5+f()))];i(new ls(Q).scale(1,.59,1),k,P+.53*b+X*S,O+Z,V+.53*S-X*b,Z,A,X)}v%4===0&&c([E,h-2,M],[P,O,V],.068,7418436)}_n(r,E,h-1.6,M+.49,1.6)}else{o(be,0,1.69,0,.69,1.22,3.17,10),o(Fe,0,3.98,0,.08,1.13,1.47,10);for(const h of[.35,2.34,3.21])l(ue,0,h,0,1.25-h*.16,.057,jt/2);for(let h=0;h<8;h++){const E=h*jt/4;s(16764265,Math.sin(E)*.95,1.94,Math.cos(E)*.95,.25,.46,.055,0,E,0,!0)}const g=ai();for(let h=0;h<4;h++){const E=h*jt/2;g.box(be,Math.sin(E)*1.65,Math.cos(E)*1.65,0,.47,2.18,.087,0,0,-E);for(const M of[1,1.44,1.88,2.32,2.68])g.box(M>2.6?Fe:ue,Math.sin(E)*M,Math.cos(E)*M,.052,.48,M>2.6?.16:.032,.035,0,0,-E);g.cable([0,0,.08],[2.84*Math.sin(E),2.84*Math.cos(E),.08],.076,ue)}g.oval(de,0,0,.15,.25,.25,.25);const m=g.finish();m.name="sails",m.position.set(0,3.26,1.06),r.add(m)}for(let g=-5;g<=5;g++)if(s(ue,g*.09,.19,2.2+g*.27,1.13,.09,.25,0,.27),g%2){const m=g*.09-.55,h=2.2+g*.27;c([m,.2,h],[m,.8,h],.037,ve),a(16768386,m,.8,h,.102,.132,.102,8,0,0,0,!0)}for(let g=0;g<16;g++){const m=2.36+g*.22,h=3*Math.cos(m),E=3*Math.sin(m);a(g%3?13584245:16750692,h,.36,E,.36,.32,.34,8)}const _=g=>[g*.48,1.52+.94*(g/6)**2,3.14-Math.abs(g)*.09];for(let g=-6;g<=6;g++){const m=_(g);Math.abs(g)===6&&o(ue,m[0],1.29,m[2],.044,.074,2.6,6),g<6&&c(m,_(g+1),.021,ve),g%2===0?a(16768887,m[0],m[1]-.085,m[2],.093,.125,.093,8,0,0,0,!0):o(g%3?Fe:be,m[0],m[1]-.18,m[2],.19,0,.36,3)}return u()}function $v(){const{box:n,cyl:t,oval:e,ring:i,cable:r,group:s,finish:o}=ai();for(const a of[!1,!0]){const l=a?-4:2,c=a?.63:1,u=a?1739657:Fe;e(ve,l,-.14,0,2.96*c,.87*c,1.1*c,16),e(u,l,.08,0,3*c,.68*c,1.1*c,16),e(be,l,.4,0,2.91*c,.33*c,1.07*c,16),n(be,l,1.03*c,0,2.32*c,1.14*c,1.52*c),n(u,l,1.66*c,0,2.56*c,.17*c,1.8*c);for(let f=-2;f<=2;f++){const p=l+f*.43*c;n(ve,p,1.24*c,.777*c,.36*c,.49*c,.04),n(16764521,p,1.24*c,.811*c,.28*c,.37*c,.05,0,0,0,!0),i(ue,l+.76*f*c,-.03,1.08*c,.13*c,.035*c)}if(a)r([l-.94,.48,0],[l-1.74,1.46,0],.076,ue),n(9261623,l-1.18,.64,.28,.62,.48,.6);else{for(let f=0;f<3;f++)t([ve,be,Fe][f],l-.56,1.9+f*.43,0,.35,.35,.44,12);t(ve,l-.56,3.03,0,.43,.43,.14,12),t(ue,l+1.42,1.92,0,.038,.064,2.9,8),n(Fe,l+1,3.13,0,.9,.46,.046),n(be,l+1,3.13,.032,.21,.21,.045,0,0,jt/4),r([l+1.42,3.27,0],[l+2.6,.57,0],.022);for(let f=0;f<10;f++){const p=f/9;e(16767365,l-2.5+p*3.92,.73+2.5*p*p,.27,.076,.078,.076,6,0,0,0,!0)}}_n(s,l,1.22*c,.92*c,3.5*c),e(16767342,l+2.44*c,.65,.06,.105,.15,.105,8,0,0,0,!0),_n(s,l+2.44*c,.7,.08,2.4)}return r([-2.56,.4,0],[-1.58,.17,0],.055,be),r([-1.58,.17,0],[-.49,.54,0],.055,be),o()}function yu(n){const{box:t,cyl:e,finish:i}=ai();if(n){for(let r=-1;r<=1;r++){const s=r===0?-.28:.28,o=r*.42;t(7945270,o,.06*r,0,.48,1.04,.08,0,s),t(r===0?16765828:16772542,o,.06*r,.06,.44,.96,.05,0,s,0,!0)}for(let r=-3;r<4;r++)e(9063728,r*.16,.18*Math.sin(r),.17,.038,.038,.04,8,jt/2,0,0,!0);for(const r of[-1,1])t(Fe,.36,.21,.21,.31,.075,.06,0,0,r*.73,!0)}else{t(10175783,0,0,0,1.29,.94,.12),t(be,0,0,.065,1.18,.83,.05,0,0,0,!0);for(const r of[-1,1])t(13134386,.28*r,.15,.114,.73,.06,.035,0,0,r*.67,!0);e(Fe,0,-.07,.165,.168,.168,.068,12,jt/2,0,0,!0),t(16767079,0,-.07,.209,.12,.12,.02,0,0,jt/4,!0)}return i()}function nn(n,t,e,i=0,r=0,s=0){const o=new ke(t,new Xn({color:e,side:en}));return o.position.set(i,r,s),n.add(o),o}function Gc(n,t,e,i){const r=gs(t,e,1);r.position.z=i,n.add(r)}function qv(){const n=new Ge;for(let e=0;e<3;e++){const i=1.86+.14*e,r=-e*1.45,s=nn(n,new wn(i,.063,5,48,5.25),e===0?2555873:14221311,0,0,r);s.rotation.z=e*2.09}const t=new Ro;t.moveTo(-.82,-.34);for(const[e,i]of[[0,.24],[.82,-.34],[0,.66]])t.lineTo(e,i);for(let e=0;e<2;e++)nn(n,new Vc(t),9830399,0,-e*.56+.12,.1);return Gc(n,1501183,4.7,-1),n}function Yv(){const n=new Ge;return nn(n,new Oi(.28,16,10),16773017,-.15,-.35).scale.set(1.14,.78,.52),nn(n,new dn(.108,1.02,.1),16773017,.11,.14),nn(n,new dn(.39,.17,.12),16773017,.31,.5).rotation.z=-.42,Gc(n,16759625,2.7,.28),n}function Zv(){const n=new Ge;nn(n,new Cn(.34,.28,.79,8),16764512);for(const t of[-1,1])nn(n,new Cn(.37,.37,.088,8),9517863,0,t*.39);nn(n,new ii(.132),16776410,0,0,.323);for(const t of[-1,1])nn(n,new dn(.034,.74,.04),14054440,t*.23,0,.23);return nn(n,new Cn(.032,.068,.47,6),16744494,0,-.62),Gc(n,16749868,3.8,.4),n}function Jv(n,t,e){const i=(n-3)*.395;return[Math.sin(i)*1.65,.17-.72*Math.cos(i)+.035*Math.sin(t*2+n)-e*.018,.6+.31*Math.cos(i)]}function Kv(){const n=new Ge;for(let t=0;t<4;t++){const e=nn(n,new wn(1.86,.055,5,16,.81),10027007);e.rotation.z=t*Math.PI/2+.38}return n}function jv(n,t){const e=qv(),i=Yv(),r=Kv(),s=Zv(),o=yu(!1),a=yu(!0),l=t.map(([d,_,g])=>{const m=e.clone(),h=i.clone(),E=r.clone(),M=[o.clone(),a.clone(),h,s.clone()];M[3].scale.setScalar(1.18),d.add(...M);const v=[g,g.clone(),g.clone(),g.clone()];return n.add(m,E,...v.slice(1)),{gold:d,blue:_,gust:m,pickups:M,slot:E,hazards:v,prize:d.getObjectByName("prize"),shine:d.children.find(A=>A.isSprite)}}),c=Array.from({length:7},()=>{const d=s.clone();return n.add(d),d}),u=nn(n,new Oi(1.34,24,12),6021119);u.material.transparent=!0,u.material.depthWrite=!1,u.material.side=We,u.material.opacity=.12;const f=nn(n,new wn(1.34,.012,5,64),13434879);function p(d,_,g){d.visible=!!_&&_.z>g,d.visible&&d.position.set(_.x,_.y,g-_.z)}return(d,_,g)=>{for(let m=0;m<l.length;m++){const h=d.gates[d.next+m],{gold:E,blue:M,gust:v,pickups:A,slot:w,hazards:y,prize:D,shine:b}=l[m];for(const P of[E,M])p(P,P===E?h:h?.blue,d.z),P.visible&&(P.children[2].rotation.z=_*.46,P.children[3].rotation.y=Math.sin(_*2)*.65);for(let P=0;P<A.length;P++)A[P].visible=P===d.index;const S=A[d.index];if(S&&(S.rotation.z=Math.sin(_*2+m)*.17),D.visible=!S,b.position.z=S?-.25:.36,p(v,h?.gust,d.z),v.visible)for(let P=0;P<3;P++)v.children[P].rotation.z=_*2+P*2.09;p(w,h?.wall&&h.storm,d.z);for(let P=0;P<y.length;P++)p(y[P],h?.hazards[P],d.z),y[P].rotation.z=_*(P%2?1:-1)}for(const[m,h]of c.entries()){if(h.visible=d.lamps>m,!h.visible)continue;const[E,M,v]=Jv(m,_,g);h.scale.setScalar(.27),h.position.set(d.x+E,d.y+M,v)}u.visible=f.visible=d.echo,d.echo&&(u.position.set(d.x,d.y,0),f.position.copy(u.position))}}const Wc=Math.PI,Su=16776673,Qv=5635583,tx=16757802;function Qe(n,t,e,i=0,r=0,s=0){const o=new ke(t,new Xn({color:e}));return o.position.set(i,r,s),n.add(o),o}function ex(){const n=new Ro;for(let t=0;t<10;t++){const e=t*Wc/5,i=t%2?.22:.52;n[t?"lineTo":"moveTo"](i*Math.sin(e),i*Math.cos(e))}return n.closePath(),new Hc(n,{depth:.12,bevelSize:.035,bevelThickness:.05,bevelSegments:1})}function Eu(n){const t=new Ge,e=n?Qv:tx;Qe(t,new wn(2.32,.19,8,64),n?1519746:7741774),Qe(t,new wn(2.32,.107,8,64),e,0,0,.113);const i=new Ge;t.add(i);for(let a=0;a<4;a++){const l=a*Wc/2;Qe(i,new wn(2.57,.029,5,24,1.15),e).rotation.z=l+.21,Qe(i,new ii(.2),Su,Math.sin(l)*2.58,Math.cos(l)*2.58).scale.y=1.5}const r=Qe(t,ex(),n?13303807:16772467);r.name="prize",Qe(t,new wn(2.32,.045,6,64),Su,0,0,.214),Qe(r,r.geometry,n?1319270:9908824,0,0,-.08).scale.set(1.23,1.23,.55),r.scale.setScalar(1.13);const o=gs(e,4,1);return o.position.z=.36,t.add(o),n&&t.scale.setScalar(.66),t}function nx(){const n=new Ge,t=Qe(n,new ls(1.25,1),6496843);t.material.wireframe=!0,Qe(n,new ls(1,0),4661073);const e=Qe(n,new ii(.67),16724555,0,0,1);e.scale.x=.42;const i=gs(16717612,6,1);i.position.z=1.36,n.add(i);for(let r=0;r<8;r++){const s=r*Wc/4;Qe(n,new Ao(.24,.73,5),16728152,Math.sin(s)*1.32,Math.cos(s)*1.32).rotation.z=-s}return n}function ix(n){const t=new Bv({alpha:!0,antialias:!0,powerPreference:"high-performance"}),e=t.domElement;n.prepend(e);const i=new ap,r=new hn(40,1,.1,240),s=i.fog=new Fc(12491214,.011),o=new jp(16773631,13207485,1.46);i.add(o);const a=new ua(16766616,2.35);a.position.set(-6,8,2);const l=new ua(16750704,3.55);l.position.set(-4,2,-6);const c=new ua(6659839,1.1);c.position.set(4,4,1),i.add(a,l,c);function u(R){o.color.set([16773631,13957375,12582890,12035839,9161727][R]),o.groundColor.set([13207485,16365714,15110577,14370424,4941258][R]),l.color.set([16750704,16771004,10551276,16734109,5439466][R]),a.color.set([16766616,16767390,16772066,15899574,10738431][R]),a.intensity=[2.35,2.74,1.81,1.56,1.25][R],l.intensity=[3.55,3.7,3.2,4.1,4.28][R],c.color.set([6659839,8171519,7963903,9199871,6782463][R])}const{ship:f,spinners:p}=Wv();i.add(f);const d=hr(517),_=new Ge,g=new Ge;i.add(_,g);const{bird:m,wings:h}=Xv(),E=$v();g.add(m,E);const M=va(123,"beacon"),v=va(174,"wind"),A=va(209,"grove"),w=[],y=new Set;function D(R,U,W,H,ut,lt,St){const gt=U.clone();gt.position.set(W,H,ut),gt.scale.setScalar(lt),gt.rotation.y=St,R.add(gt);const it=gt.getObjectByName("sails");it&&w.push(it);const ht=gt.getObjectByName("beam");return ht&&y.add(ht),gt}let b=[];function S(R){u(R);for(const H of b){g.remove(H),y.delete(H.getObjectByName("beam"));const ut=H.getObjectByName("sails");ut&&w.splice(w.indexOf(ut),1)}const U=hr(517+R),W=[[M,v,A,M],[v,M,v,A],[A,A,v,A],[v,A,M,A],[M,A,M,v]][R];b=Array.from({length:8},(H,ut)=>D(g,W[ut%4],(ut%2?1:-1)*(16+U()*9),-4-U()*10,0,.78+U()*.79,U()-.5)),P.count=[14,16,9,40,15][R],s.color.set([13932982,16371109,12299997,7948152,4355759][R])}const P=new Vr(new wo(1),new us({color:4735092,flatShading:!0}),96);g.add(P),P.frustumCulled=!1;const O=Array.from({length:96},(R,U)=>[(U%2?1:-1)*(14+d()*24),d()*30-19,d()*135,.22+Math.pow(d(),3)*2.61]),V=Eu(!1),Y=Eu(!0),X=nx(),Z=Array.from({length:4},()=>[V.clone(),Y.clone(),X.clone()]);for(const R of Z)g.add(...R);const Q=jv(g,Z),k=new Vr(new ii(.081),new Xn({color:16773025}),60);k.frustumCulled=!1,g.add(k);const nt=new Ee;function _t(R,U,W,H,ut,lt=1){nt.position.set(W,H,ut),nt.scale.setScalar(lt),nt.updateMatrix(),R.setMatrixAt(U,nt.matrix)}const vt=new Vr(new ii(1),new Xn({color:16773049}),340);vt.frustumCulled=!1,i.add(vt);const zt=Array.from({length:340},()=>[d()-.5,d()-.5,d(),d()]),Ht=new Vr(new Oi(1,6,4),new us({roughness:.83}),96),Yt=hr(192),Gt=Array.from({length:Ht.count},(R,U)=>(Ht.setColorAt(U,new Jt([16740753,16762245,16755134][U%3])),[Yt()*45-22.5,Yt()*25,Yt()*48,Yt()*6.28]));Ht.frustumCulled=!1,g.add(Ht);const J=new Vr(new ii(.047),new Xn({transparent:!0,depthWrite:!1}),36);J.frustumCulled=!1,g.add(J);let st=-2,Mt;const wt=[];for(let R=0;R<18;R++){const U=new Ge,W=Qe(U,new Cn(.12,.086,.25,6),16756798);Qe(U,new Cn(.083,.08,.046,6),10171189,0,-.15);const H=gs(16741681,1.45);H.position.z=.17,U.add(H),wt.push({lantern:U,shade:W,x:d()-.5,y:d(),d:10+d()*38}),_.add(U)}const Tt=[];for(const R of[-1,1]){const U=new Ie,W=new Float32Array(108);U.setAttribute("position",new Xe(W,3));const H=new mp(U,new ph({color:9568255,transparent:!0,opacity:.8}));H.frustumCulled=!1,g.add(H),Tt.push({data:W,line:H,side:R,samples:0})}let Ot=0,Zt=0,L=0,at=0,tt=1,K=0,j=0;function F(){r.aspect=n.clientWidth/Math.max(1,n.clientHeight),tt=Math.min(devicePixelRatio,1.65,Math.sqrt(23e5/(n.clientWidth*n.clientHeight))),t.setPixelRatio(tt),t.setSize(n.clientWidth,n.clientHeight,!1),r.updateProjectionMatrix()}function G(R){u(0);const U=r.aspect,W=U<.96,H=Math.min(1,U/1.59);r.fov=40,r.position.set(L*.5,at*.35,0),r.lookAt(0,0,-13),s.density=.012,s.color.set(12491214),f.position.set(W?0:2.34*H,.47+Math.sin(R*1.15)*.12+(W?1.56:0),-13),f.scale.setScalar(W?Math.min(.61,U*.95):H*(n.clientWidth<690?.83:.91)),f.rotation.set(-.12+.025*Math.cos(R),1.16+.083*Math.sin(R*.43)+L*.07,-.06+.024*Math.sin(R*.8),"YXZ");for(const{lantern:ut,x:lt,y:St,d:gt}of wt)ut.visible=W||lt>.03,ut.position.set((lt*U*.76+Math.sin(R*.36+gt)*.016)*gt,((St+R*.012)%1-.55)*gt*.8,-gt)}function et(R,U,W,H){const ut=r.aspect<.96,lt=ut?Math.min(1.65,.91/r.aspect):1,St=(R.boost||R.wind)&&H;r.fov+=((ut?70:57)+(St?7:0)-r.fov)*(1-Math.exp(-W*6));const gt=-Math.expm1(-W*10);if(Ot+=((H?R.vx:0)-Ot)*gt,Zt+=((H?R.vy:0)-Zt)*gt,r.position.set(R.x-Ot*.048,R.y+1.56*lt-Zt*.03,6.25*lt),r.rotation.set(.047,0,-.004*Ot),s.density=.0145,f.scale.setScalar(.305),f.rotation.set(Zt*.031,-Ot*.033,-Ot*.051,"YXZ"),f.position.set(R.x,R.y,0),H&&R.time<1.1){const ot=(1-R.time/1.1)**3;f.rotation.y+=ot*.95,f.position.y+=ot*1.22,f.scale.multiplyScalar(1+ot*.87)}if(E.visible=R.index>=3,E.visible){const yt=58-40*(R.index===3?_l.smoothstep(R.z/R.gates.at(-1).z,.1,.94):.72+R.lamps*.04),I=ut?-.2:-.43;E.scale.setScalar(ut?.57:1),E.position.set(R.x+yt*I,R.y+Math.sin(U*1.6)*.19+(ut?5:-1.7),-yt),E.rotation.set(.05*Math.cos(U),-.38+.13*Math.sin(.38*U),.04*Math.sin(U*1.2))}const it=R.gates[R.next],ht=it?.blue?_l.smoothstep(24-(it.z-R.z),0,24):0;m.scale.setScalar(.41+.38*ht),m.position.set(R.x+(ut?1.08:1.48),R.y+.36+.12*Math.sin(U*4),-.5),ht&&!R.boost?(m.position.x+=ht*(it.blue.x-R.x-1.1)*.76,m.position.y+=ht*(it.blue.y-R.y)*.69,m.position.z-=ht*1.9):ht&&(m.position.x+=(it.x-m.position.x)*ht,m.position.y+=(it.y-m.position.y)*ht,m.position.z+=(R.z-it.z+.5)*ht),m.rotation.y=-R.vx*.043,h[0].rotation.z=Math.sin(U*16)*.64,h[1].rotation.z=-h[0].rotation.z;for(let ot=0;ot<b.length;ot++){const yt=b[ot];yt.position.z=(R.z+155-ot*21)%168-160,yt.visible=yt.position.z>-137}for(let ot=0;ot<P.count;ot++){const[yt,I,ct,ft]=O[ot];_t(P,ot,yt,I,(R.z+ct)%135-128,ft)}P.instanceMatrix.needsUpdate=!0;for(const[ot,yt]of Z)ot.scale.setScalar(R.goldRadius/2.36),yt.scale.setScalar(R.blueRadius/2.32);Q(R,U,Zt),Ht.visible=R.index===2&&H,Ht.visible&&(Gt.forEach(([ot,yt,I,ct],ft)=>{nt.position.set(ot+Math.sin(U+ct)*1.3,12-(yt+U*.84)%25,2-(I+48-R.z%48)%48),nt.rotation.set(ct+U*2,ct*2+U,Math.sin(ct+U)),nt.scale.set(.105,.019,.06),nt.updateMatrix(),Ht.setMatrixAt(ft,nt.matrix)}),nt.rotation.set(0,0,0),Ht.instanceMatrix.needsUpdate=!0);let Dt=0;for(let ot=0;ot<Z.length;ot++){const yt=R.gates[R.next+ot],I=R.gates[R.next+ot-1]||{x:0,y:0,z:0};if(yt)for(let ct=1;ct<16;ct++){const ft=ct/16,bt=R.z-(I.z+(yt.z-I.z)*ft);bt<0&&_t(k,Dt++,I.x+(yt.x-I.x)*ft,I.y+(yt.y-I.y)*ft,bt,1+.24*Math.sin(U*6+ct))}}k.count=Dt,k.instanceMatrix.needsUpdate=!0;const Rt=R.time-st;if(J.visible=Rt<.87&&Rt>=0&&!!Mt,J.visible){const ot=Math.max(0,1-Rt/.85);J.material.opacity=ot**.62;for(let yt=0;yt<36;yt++){const I=yt*2.4,ct=1.07+(1-ot**3)*(.46+yt%9*.21);nt.rotation.z=I,nt.position.set(Mt.x+ct*Math.cos(I),Mt.y+ct*Math.sin(I),Rt*(yt%4)*.55),nt.scale.set(1.2+ot*3.8,.32+ot*.42,.46),nt.updateMatrix(),J.setMatrixAt(yt,nt.matrix)}nt.rotation.z=0,J.instanceMatrix.needsUpdate=!0}for(const ot of Tt){const{data:yt,line:I,side:ct}=ot;yt.copyWithin(3,0,-3),yt[0]=R.x+ct*.56,yt[1]=R.y-.425,yt[2]=.38,ot.samples=Math.min(ot.samples+1,yt.length/3);let ft=1;for(let bt=5;bt<ot.samples*3;bt+=3)yt[bt]+=W*(St?17:10),yt[bt]<(St?4.6:1.81)&&ft++;I.visible=H&&ft>1,I.geometry.setDrawRange(0,ft),I.geometry.attributes.position.needsUpdate=!0}}function Ut(R,U,W){W&&(j+=U);const H=j;_.visible=!R,g.visible=!!R,R?et(R,H,U,W):G(H),r.updateProjectionMatrix();for(const ut of p)ut.rotation.z=H*(R?27:6);for(const ut of w)ut.rotation.z=H*.53;for(const ut of y)ut.rotation.y=H*.63+ut.parent.position.x;zt.forEach(([ut,lt,St,gt],it)=>{const ht=R?(St*70-R.z%70+70)%70:St*30+1,Dt=R?.017:ht*(r.aspect<1?81e-5:.00138);_t(vt,it,r.position.x+ut*(R?29:ht*r.aspect*.8),r.position.y+lt*(R?17:ht*.83)+Math.sin(H*.6+it)*.33,-ht,Dt*(.7+.54*Math.sin(3*H+gt*70)))}),vt.instanceMatrix.needsUpdate=!0,t.render(i,r),R&&U>.036?K++:K=Math.max(0,K-1),K>25&&tt>.74&&(tt=Math.max(.74,tt*.8),t.setPixelRatio(tt),K=0)}const Lt=new N,C=new N;function x(R,U){const W=R.gates[R.next];if(U.hidden=!W,!W)return;Lt.set(R.x,R.y,R.z-W.z).project(r),C.set(W.x,W.y,R.z-W.z).project(r);const H=Math.hypot(R.x-W.x,R.y-W.y)<R.goldRadius||W.blue&&Math.hypot(R.x-W.blue.x,R.y-W.blue.y)<R.blueRadius;U.style.left=(1+Lt.x)*50+"%",U.style.top=(1-Lt.y)*50+"%",U.classList.toggle("lock",!!H);const ut=Math.atan2(R.y-W.y,W.x-R.x);U.style.setProperty("--angle",ut+"rad"),U.classList.toggle("outside",Math.abs(C.x)>.94||Math.abs(C.y)>.89)}return{resize:F,draw:Ut,canvas:e,aim:x,pointer(R,U){L=R,at=U},reset(R){Ot=Zt=K=0,S(R),st=-2,r.fov=57;for(const U of Tt)U.samples=0},burst(R,U){st=R.time,Mt={x:R.x,y:R.y},J.material.color.set(U)}}}const Ks=["邮袋签","航图碎片","回音","灯火","家书"],js=["张","块","段","处","封"],xa="starlit-town.airmail.v1",ln=(n,t,e="",i="")=>`<button data-fly="${n}" class="${i}">${e?Se(e):""}${t}</button>`,xi=(n,t,e)=>ln(n,t,e,"depart"),rx=(n,t)=>t.hit===n.count?"全环送达":t.mail>=n.need?"已完成":"待搜寻";function sx({game:n,toolbar:t,home:e,toast:i,warn:r,graphic:s}){const o=document.createElement("section");o.id="sky";const a=ix(o),l=document.createElement("div");l.className="flightUi",o.append(l),document.body.prepend(o);const c=F=>l.querySelector(F);let u=Aa(),f=u.log,p=uo(null),d=!1,_=!1;const g=xa+".gentle";try{p=uo(localStorage.getItem(xa)),u=wf(localStorage.getItem(ol)),f=u.log,d=localStorage.getItem(g)==="1"}catch{r("无法读取邮航记录")}function m(){try{localStorage.setItem(ol,JSON.stringify(u)),localStorage.setItem(xa,JSON.stringify(p))}catch{r("无法保存，当前航程仅在本页有效")}}const h=Lf({ui:l,quest:()=>u,save:m,render:Z,dock:Q,fly:Mt,toolbar:t,graphic:s,toast:i,archive:()=>K.story(),career:()=>p}),E=()=>Math.round(Pe(f)*100/Me.length)+"%",M=()=>Pe(f)===Me.length,v=()=>ln("pace",d?"切回标准速度":"开启舒缓驾驶","plane");function A(){d=!d;try{localStorage.setItem(g,d?"1":"0")}catch{i("驾驶偏好仅本次有效")}w==="paused"?(y.gentle=d,wt()):Mt(y.index)}let w,y,D=0,b=0,S,P=0,O=!0,V=0;const Y=new Set,X=()=>{Y.clear(),S=null,c(".stick")?.remove()};function Z(F,G){X(),h.stop(),F!=="tale"&&(document.querySelector("#notice").textContent=""),Hu(["epilogue","reunion"].includes(F)?6:F==="tale"?7:F==="landed"?0:y?y.index+1:0,F==="paused"),o.className=w=F,o.dataset.route=y?.index??"",l.innerHTML=G,O=!0,document.body.classList.contains("keyboard")&&F!=="running"&&c(".depart, button:not(:disabled)")?.focus({preventScroll:!0})}function Q(){y=null,Z("dock",`<div class="skyTitle">
      <h1><img alt="星灯小镇" src="/starlit-town/lantern/logo.webp"></h1>
      <div class="skySub"><i></i>云海邮航<i></i></div>
      ${xi("go",M()?u.read?"重温结局":"灯火归来":u.chapters[0].opened?"继续航程":"开始冒险",M()?"mail":"plane")}
      <div class="skyLinks">${ln("map","航线图","map")}${ln("journal","航海日志","book")}</div>
      ${Pe(f)?`<div class="routeState">主线 ${E()}　·　${M()?"灯火归来":Me[Pe(f)].name}</div>`:""}
    </div>${t()}`)}function k(F,G,et,Ut){Z(F,`<div class="airPanel"><h2>${G}</h2>${et}<div class="skyBtns">${Ut}</div></div>`)}function nt(){y=null;const F=Pe(f);k("chart","航线图",`<p>主线 ${E()}　·　${F} / 5 章已完成</p>
      <div class="airRoutes">${Me.map((G,et)=>`<button data-fly="route${et}" ${et>F?"disabled":""}>
      <span>0${et+1}</span>${G.name}<small>${et>F?Se("lock"):f[et].score?f[et].score+" 分 · "+rx(G,f[et]):"目标 "+G.need+js[et]}</small></button>`).join("")}</div>`,ln("dock","返回港口","home")+(M()?ln("renew","重走主线","restart"):""))}function _t(F){const G=Me[F],et=f[F];k("detail",G.name,`<p>${G.count} 道星环 · ${cl[F]} · 目标 ${G.need}</p>
      <p>${G.from}　「${G.intro}」</p>
      <p>${il[F]}</p>
      ${et.mail>=G.need?`<blockquote>${Ta[F]}</blockquote>`:""}
      <p>最多收集 ${et.mail} 封　最高分 ${et.score}</p>`,xi("start"+F,u.chapters[F].ready?"启航":"进入章节","plane")+ln("map","航线图","map"))}function vt(){w!=="running"||y.done||k("paused","暂停飞行",`<p>${Me[y.index].name}　${cl[y.index]}　${y.mail} / ${Me[y.index].need}</p><blockquote>${il[y.index]}</blockquote>
      <p>方向键、WASD 或按住拖动控制方向和高度。<br>金环收 1 份，蓝环收 2 份，贴近星心有额外奖励。</p>
      <p>按空格或点冲刺，双倍得分并击破红雷。<br>冲刺穿蓝环，小黄鸟代收金环，共得 3 份。<br>穿环补充能量，漏环会中断连击。</p>`,xi("resume","继续")+ln("again","重飞","restart")+ln("dock","返航","home")+`<div class="paceOption">${v()}<small>舒缓驾驶会放慢航速，通关要求不变。</small></div>`)}function zt(F){if(y=null,F>Pe(f))return nt();if(u.chapters[F].ready)return Mt(F);h.resume()}function Ht(){const F=Me[y.index],G=y.mail>=F.need,et=y.index===Me.length-1;Le(G?"win":"turn"),k("landed",G?["邮袋里的印章","找回航图","听见了！","追上海燕号","七灯齐明"][y.index]:"还差 "+(F.need-y.mail)+js[y.index]+Ks[y.index],`<div class="completion">主线 ${E()}　·　已完成 ${Pe(f)} / 5 章</div>
      <p>${F.name}　${y.mail} / ${F.need} ${js[y.index]}${Ks[y.index]}　·　${y.score} 分 ${_?"✦ 新纪录":""}</p>
      <p>穿环 ${y.hit} / ${F.count}　最高连击 ${y.chain}　${Yt(!0)}</p>
      <blockquote>${G?Ta[y.index]:"试试提前转向，松开方向键就能稳住高度。遇到分岔时，穿过蓝环能一次收两份。"}</blockquote>`,(G?(et?xi("epilogue","回到码头","home"):xi("start"+(y.index+1),"前往"+Me[y.index+1].name,"plane"))+ln("again","重飞","restart"):xi("again","再飞一次","restart")+(d?"":v()))+ln("dock","返航","home"))}function Yt(F=!1){return[F?"小鸟协投 "+y.relay+" 次":"露米 · 寻找邮袋签","借风 "+y.rides+" 次",F?"回声保护 "+y.saves+" 次":y.echo?"回声护盾已就绪":"回声 "+y.combo%3+" / 3",(y.repair?"修理就绪 · ":y.echo?"护盾就绪 · ":"")+"穿越缺口 "+y.dodges+" 次","引航灯 "+y.lamps+" / 7"][y.index]}let Gt,J=0,st=-1;function Mt(F){if(!u.chapters[F]?.ready)return nt();y=vf(F,d,u.chapters),J=0,st=-1,a.reset(F),wt(),Le("takeoff"),Ot(Me[F].from+"　"+Me[F].intro,3.25)}function wt(){Z("running",`<div class="post"><strong>${Me[y.index].name}</strong> <small>${y.index+1} / 5 ${d?"· 舒缓":""}</small>
      <div>${Se("mail")}<b id="mail"></b> <span id="score"></span></div></div>
      <div class="distance"><div class="routeCue"></div><i></i></div>
      <button aria-label="暂停" data-fly="pause">${Se("pause")}</button>
      <div class="crewCue" hidden></div>
      <div class="callout" role="status"></div>
      <div class="aim"></div>
      <div class="pilotHelp"></div>
      <button data-fly="boost">${Se("boost")}<b></b></button>`),Gt=["#mail","#score",".distance i",".callout",".pilotHelp","[data-fly=boost]","[data-fly=boost] b",".aim",".routeCue",".crewCue"].map(c),Tt=0,Zt()}let Tt=0;function Ot(F,G=1.25){Gt[3].textContent=F,Tt=y.time+G}function Zt(){const[F,G,et,Ut,Lt,C,x]=Gt,R=(it,ht)=>{it.textContent!==ht&&(it.textContent=ht)};R(F,y.mail+" / "+Me[y.index].need),R(G,y.score+" 分"+(y.combo>1?"　×"+y.combo+" 连击":"")),et.style.transform="scaleX("+Math.min(1,y.z/y.gates.at(-1).z)+")",Ut.style.opacity=y.time<Tt?1:0;const U=y.time<J,W=gf(y);W&&st!==y.next&&(hf(W.x-y.x),st=y.next),Lt.hidden=!W&&!U&&(y.time>6.8||y.index>0),Lt.hidden||R(Lt,W?y.energy>=1&&!y.stun?"雷区 · 冲刺可击破":"雷区 · 避开红雷":U?"金环 1 张 · 蓝环 2 张 · 冲刺穿蓝环 3 张":y.time>3.2?"跟随白色尖角 · 准星变青后松开方向":matchMedia("(pointer:coarse)").matches?"按住拖动转向和升降":"WASD / 方向键 或 按住拖动"),R(Gt[8],Yt());const H=y.gates[y.next],ut=H?.gust,lt=Gt[9],St=H?.blue&&H.z-y.z<21,gt=y.done?"":W?"小黄鸟 · 前方有雷":ut&&ut.z>y.z?"阿蓝 · 风洞在"+(ut.x>y.x+.8?"右边":ut.x<y.x-.8?"左边":"正前方"):St?"小黄鸟 · 蓝环在"+(H.blue.x>y.x?"右边":"左边"):y.time<3.3?"":y.next===2?["露米 · 邮戳在发光","阿蓝 · 追上航图了","墨墨 · 跟着我的歌","阿蓝 · 我看见船尾了","露米 · 妈妈，跟着灯走"][y.index]:"";lt.hidden=!gt,gt&&R(lt,gt),o.classList.toggle("fast",!!(y.boost||y.wind)),o.classList.toggle("struck",!!y.stun),C.disabled=y.energy<1||!!y.boost||!!y.stun||y.done,R(x,y.boost?"双倍得分":y.energy<1?Math.round(y.energy*100)+"%":matchMedia("(pointer:coarse)").matches?"冲刺":"冲刺 · 空格"),C.style.setProperty("--amount",100*(y.boost?y.boost/2.65:y.energy)+"%")}function L(F,G){const et={repair:"阿蓝 · 修好引擎并充满能量",wind:"借风 · 冲刺已充满",guard:"回声护盾 · 连击保留",dodge:"精准穿越",storm:"雷击减速",shield:"击破雷云",miss:"漏过星环",blue:"双份"+Ks[y.index],relay:"小黄鸟协投 · 3 "+js[y.index],perfect:"正中星心",hit:"收集到"+Ks[y.index]};Ot(et[F]+(G?"　+"+G:"")),Le(F==="repair"?"light":F,y.combo),G&&n.motion&&a.burst(y,["blue","relay","wind","dodge"].includes(F)?7733247:16767828)}function at(){xf(y)&&(Le("boost"),Ot("冲刺　双倍得分"),Zt())}function tt(F){if(y.done){V-=F,V<=0&&Ht();return}const G=(R,U)=>Number(Y.has(R)||Y.has(U)),et=S?S.x:G("KeyD","ArrowRight")-G("KeyA","ArrowLeft"),Ut=S?S.y:G("KeyW","ArrowUp")-G("KeyS","ArrowDown"),Lt=y.next,C=y.notes,x=y.lamps;for(uf(y);F>0&&!y.done;){const R=Math.min(F,.011111111111111112);Mf(y,R,et,Ut,L),F-=R}if(y.next!==Lt&&y.index===0&&y.next===3&&(J=y.time+2.55),(C<y.notes||x<y.lamps)&&Le("beacon",y.lamps),y.done){_=y.score>p[y.index].score,Rf(u,y);const R=p[y.index];for(const U of["score","hit","mail"])R[U]=Math.max(R[U],y[U]);m(),V=.56}Zt()}const K={go:h.resume,dock:Q,map:nt,pause:vt,resume:wt,pace:A,journal:h.journal,epilogue(){y=null,h.reunion()},renew(){k("detail","重走主线","<p>从码头重新开始，保留历次最高分。当前章节进度和结局将重置。</p>",xi("confirmReset","重新出发","restart")+ln("map","取消"))},confirmReset(){M()&&(u=Aa(),f=u.log,m(),h.resume())},again:()=>Mt(y.index),boost:at,story(){cancelAnimationFrame(D),o.hidden=!0,l.replaceChildren(),e()}};l.addEventListener("click",F=>{const G=F.target.closest("[data-quest]")?.dataset.quest;if(G){mr(n),h.act(G);return}const et=F.target.closest("[data-fly]")?.dataset.fly;et&&(mr(n),et!=="boost"&&Le("tap"),et.startsWith("route")?_t(Number(et.at(-1))):et.startsWith("start")?zt(Number(et.at(-1))):K[et]())}),document.addEventListener("keydown",F=>{if(!(o.hidden||document.querySelector("dialog").open||F.altKey||F.ctrlKey||F.metaKey)){if(F.code==="Enter"&&w==="running"&&document.activeElement===document.body&&!F.repeat){F.preventDefault(),vt();return}if(F.code==="Escape"){if(F.repeat)return;w==="running"?vt():w==="paused"?wt():w==="detail"?nt():w!=="dock"&&Q();return}w==="running"&&(Y.add(F.code),F.code==="Space"&&(F.preventDefault(),F.repeat||at()))}}),document.addEventListener("keyup",F=>Y.delete(F.code)),o.addEventListener("pointerdown",F=>{if(w!=="running"||F.target.closest("button")||S||F.button!==0)return;o.setPointerCapture(F.pointerId),S={id:F.pointerId,left:F.clientX,top:F.clientY,x:0,y:0};const G=document.createElement("div");G.className="stick",G.style.left=F.clientX+"px",G.style.top=F.clientY+"px",G.innerHTML="<i></i>",l.append(G)}),o.addEventListener("pointermove",F=>{if(w==="dock"&&n.motion&&a.pointer(F.clientX/innerWidth-.5,.5-F.clientY/innerHeight),S?.id!==F.pointerId)return;const G=46;S.left=Math.max(F.clientX-G,Math.min(S.left,F.clientX+G)),S.top=Math.max(F.clientY-G,Math.min(S.top,F.clientY+G)),S.x=rl(F.clientX-S.left),S.y=rl(S.top-F.clientY),c(".stick").style.left=S.left+"px",c(".stick").style.top=S.top+"px",c(".stick i").style.transform="translate("+S.x*31+"px,"+-S.y*31+"px)"}),o.addEventListener("lostpointercapture",F=>{F.pointerId===S?.id&&(S=null,c(".stick")?.remove())}),window.addEventListener("blur",()=>{o.hidden||vt()}),document.addEventListener("visibilitychange",()=>{document.hidden&&!o.hidden&&vt()}),window.addEventListener("resize",()=>{o.hidden||(a.resize(),O=!0)}),a.canvas.addEventListener("webglcontextlost",()=>{vt(),i("图形设备连接中断，正在恢复")}),a.canvas.addEventListener("webglcontextrestored",()=>{O=!0});function j(F){const G=Math.max(.001,Math.min((F-b)*.001,.15));b=F,P+=G;const et=w==="running";et&&tt(G),!["tale","reunion","epilogue"].includes(w)&&(O||et||n.motion&&!y&&P>=1/45)&&(a.draw(y,et?G:P,n.motion),w==="running"&&a.aim(y,Gt[7]),O=!1,P=0),D=requestAnimationFrame(j)}return{show(){o.hidden=!1,Q(),a.resize(),b=performance.now(),D=requestAnimationFrame(j)}}}const se=n=>document.querySelector(n),ci=se("#app"),qe=se("dialog"),Uh="starlit-town.v1";let $t=Lu(),ti,rn=0,bu,Lo;const Mo=n=>se("#warning").textContent=n;try{const n=localStorage.getItem(Uh);n&&($t=Qh(n))}catch{Mo("无法读取存档，已开启新旅程。")}function Mn(){try{localStorage.setItem(Uh,JSON.stringify($t)),Mo("")}catch{Mo("浏览器未能保存，进度仅在本页有效。")}}function yo(n){clearTimeout(bu),se("#notice").textContent=n,bu=setTimeout(()=>se("#notice").textContent="",2400)}const De=()=>$t.journey;let fr=!1;const Ui=()=>De().route[1],li=()=>$t.stages[rn],wr=()=>Re[rn],Rr=n=>`<div aria-hidden="true" class="friend friend${n}"></div>`,oe=(n,t,e,i="small")=>`<button class="${i}" data-action="${n}">${e?Se(e):""}<span>${t}</span></button>`,In=(n,t,e)=>`<button class="circle" data-action="${n}" aria-label="${t}" title="${t}">${Se(e)}</button>`,Nh=()=>document.fullscreenEnabled?In("full",document.fullscreenElement?"退出全屏":"全屏",document.fullscreenElement?"exit":"full"):"",ox=()=>In("audio",$t.audio?"静音":"开启声音",$t.audio?"sound":"mute"),Fh=()=>`<nav>${["home","ending"].includes(ti)?"":In("journal","旅程手记","book")}${ox()}${In("settings","设置","settings")}${Nh()}</nav>`,ax=Array.from({length:44},(n,t)=>`<i style="left:${t*17.37%99}%;top:${t*t*13.07%97}%;animation-delay:-${t%11}s;animation-duration:${5+t%8}s"></i>`).join("");function _s(n,t,e){qe.close(),se("#notice").textContent="",ti=ci.className=n,ci.innerHTML=`<div class="scenery"></div><div class="dust">${ax}</div>${t}${Fh()}`;const i=se(e);i?.focus({preventScroll:!0}),n==="atlas"&&i.scrollIntoView({block:"nearest",inline:"center"})}let Ma;function Oh(){if(!Ma)try{Ma=sx({game:$t,toolbar:Fh,home:hs,toast:yo,warn:Mo,graphic:zh})}catch(n){console.error(n),hs(),yo("三维场景初始化失败，请检查 WebGL 2。已进入小镇往事。");return}ti="home",ci.hidden=!0,ci.replaceChildren(),Ma.show()}function hs(){Hu(7),ci.hidden=!1,_s("home",`<header>${In("flight","返回云海","back")}</header><section class="menu">
    <h1><img src="/starlit-town/lantern/logo.webp" alt="星灯小镇" onerror="this.replaceWith(this.alt)"></h1>
    <div class="subtitle" lang="en">Starlit Town</div>
    <div class="actions">
      ${oe("start",$t.started?"继续冒险":"开始冒险","play","primary")}
      ${oe("guide","旅行手册","book","secondary")}
    </div>
  </section>`,".primary")}function Sr(){const n=De(),t=n.route.length,e=Ci(n),i=e[0]??4,r=e.length===2;_s("atlas",`<header>${In("home","返回首页","home")}<h2>旅行地图</h2></header>
  <div class="scrollMap"><div class="island">
  ${Re.map((s,o)=>{const a=n.route.includes(o),l=a?"clear":e.includes(o)?"ready":"locked";return`<button class="place ${l}" data-action="visit" data-id="${o}" style="left:${s.x}%;top:${s.y}%"
      aria-label="${s.name}${a?"，重玩，最佳 "+$t.stages[o].best+" 步":l==="ready"?"，出发":"，未解锁"}">
      ${l==="ready"?'<b class="pin">'+Se("star")+"</b>":""}
      <span>${Se(a?"star":l==="ready"?"play":"lock")}${s.name}</span>
    </button>`}).join("")}
  </div></div>
  <footer>${Se("star")} ${t} / ${Re.length}
    ${n.ending!==null?oe("ending","查看结局","next"):r?oe("fork","选择同行伙伴","next"):oe("advance",(n.active===null?"前往":"继续")+Re[i].name,"next")}
  </footer>`,'.place[data-id="'+i+'"]')}function xc(){ui("岔路口",`<p>两处都要去。日落前先到的地方，将决定谁能带上领航工具。</p>
    <div class="branches">${[1,2].map(n=>`<button data-action="commit" data-id="${n}">
      ${Rr(n)}<b>先去${Re[n].name}</b>
      <strong>${jr[n]}</strong><span>${Pu[n]}</span></button>`).join("")}</div>`,"fork")}function cx(){const n=De(),t=Ci(n),e=[...n.route];n.active!==null&&n.step>2&&(n.active!==3||n.step>3)&&n.active!==4&&e.push(n.active),ui("旅程手记",`<div class="tabs">${Eo.map((i,r)=>`<button data-action="bio" data-id="${r}">${Rr(r)}${i}</button>`).join("")}</div>
    <p class="objective">${n.ending!==null?"归港 · "+Cu[n.ending][0]:t.length===2?"在森林和原野之间选择先去的一站":n.active===3&&n.step===3?"按树屋、风车的顺序发回四拍灯号":n.active!==null&&n.step>2?"继续听伙伴说完这段旅程":Mc[t[0]]}</p>
    <div class="entries">${e.map((i,r)=>`<article><strong>0${r+1}　${Re[i].name}</strong>
      ${n.route.includes(i)?`<button data-action="read" data-id="${i}">回顾对话 ${Se("book")}</button>`:""}
      <p>${Zh[i]}</p></article>`).join("")||"<p>第一夜。我们在微光港等一艘迟到的邮船。</p>"}</div>
    ${oe("close","合上手记","book","primary")}`,"journal")}function lx(n){const t=De(),e=t.route.indexOf(n);if(e<0)return;const i={route:t.route.slice(0,e),active:n,step:0};let r="";for(;pr(i);){const[s,o]=pr(i);r+=`<article><strong>${Eo[s]}</strong><p>${o}</p></article>`,i.step++}ui(Ru[n],`<div class="entries">${r}</div>${oe("journal","回到手记","book","primary")}`,"journal")}function ux(n){const t=n===0||Ui()===n;ui(Eo[n],`${Rr(n)}<p>${Jh[n]}</p>
    <p class="objective">${jr[n]} · ${t?Pu[n]:"先去"+Re[n].name+"可解锁"}</p>
    ${oe("journal","回到手记","book","primary")}`,"bio")}function Qs(n){Sc($t,"enter",n)&&(Mn(),dr())}function dr(){const n=De();if(n.active===null)return Sr();rn=n.active;const[t,e,i]=pr(n),r=ds(n);let s;if(i==="board")s=oe("puzzle","修复光路","play","primary"),li().best&&(s+=oe("record","沿用通关记录","check","plain"));else if(i==="signal"){const o=n.draft.length===4;s=`<div class="pulses" aria-live="polite">${Array.from(n.draft.padEnd(4,"_"),a=>`<b>${a==="."?"短":a==="-"?"长":"·"}</b>`).join("")}</div>
      <div class="pulseActions">${oe("short","短光","star")}${oe("long","长光","star")}${In("erase","撤回一拍","undo")}</div>
      <small role="status">${o?"雾里没有回应，检查顺序后再试。":"树屋在前，风车在后"}</small>`}else i==="final"?s=oe("window","点亮窗台","star","primary")+oe("partner",r===1?"小鸟送航图":"放纸灯船","next","secondary"):i?s=oe("complete",i==="fork"?"选择路线":"返回地图","map","primary"):s=oe("next","继续",null,"primary story-continue");if(_s("story",`<header>${In("map","旅行地图","map")}<h2>${wr().name}</h2></header>
    <div class="chapter"><span>第 ${n.route.length+1} 章</span>${Ru[rn]}</div>
    <section class="speech ${i==="signal"?"signal":""}">${Rr(t)}
      <div class="words"><b>${Eo[t]}</b><p>${e}</p>
      ${i==="board"?`<small>${Se("star")}${Mc[rn]}</small>`:""}</div>
      <div class="responses">${s}</div>
    </section>`,i==="signal"?to("short"):".primary"),ci.dataset.location=rn,i==="signal"){se(to("erase")).disabled=!n.draft;for(const o of["short","long"])se(to(o)).disabled=n.draft.length===4;n.draft.length===4&&se(to("erase")).focus()}}const to=n=>'[data-action="'+n+'"]';function Si(n,t){const e=pr(De())?.[2]==="fork";Sc($t,n,t)&&(Mn(),De().ending!==null?(Le("win"),Hh()):De().active===null?(Sr(),e&&xc()):dr())}function Tu(n){ba(n),Si("pulse",n),De().step===4&&Le("light")}function hx(){ui("重走旅程",`<p>从微光港重新出发，可以选择另一位伙伴。五站的最佳成绩和通关记录都会保留。</p>
    ${oe("confirm","重新出发","restart","primary")}`)}function ui(n,t,e=""){qe.className=e,qe.innerHTML=`${In("close","关闭","close")}<h2 id="modalTitle">${n}</h2>${t}`,qe.showModal(),qe.querySelector(".primary, input")?.focus({preventScroll:!0}),qe.scrollTop=0}function fx(){ui("旅行手册",`<div class="party">${[1,0,2].map(Rr).join("")}</div>
    <p>海燕号迟迟没有进港。作为守灯人，你要和露米、墨墨、阿蓝一起，找回雾里的船。</p>
    <ol><li>选择带有 ▶ 标记的地标。先去的地方会改变伙伴能力和结局选项。</li>
    <li>点击方块顺时针旋转，让太阳的光沿线传递。</li>
    <li>接通所有光路，点亮每一颗星。翻开旅程手记，拼出回信的灯号。</li></ol>
    <p class="keys">方向键移动 · 空格旋转 · Z 撤销 · Esc 返回</p>
    ${oe("start",$t.started?"继续冒险":"开始冒险","play","primary")}`,"guide")}function Bh(){ui("游戏设置",'<div class="switches">'+[["audio","游戏声音","sound"],["music","背景音乐","music"],["motion","动态效果","sparkles"]].map(([t,e,i])=>`<label>${Se(i)}${e}<input type="checkbox" role="switch" name="${t}" ${$t[t]?"checked":""}></label>`).join("")+"</div>"+[["scoreVolume","配乐音量"],["fxVolume","音效音量"]].map(([t,e])=>`<label class="mixLevel">${e}<input type="range" aria-label="${e}" name="${t}" min="0" max="100" value="${$t[t]}" style="--level:${$t[t]}%"><output>${$t[t]}%</output></label>`).join("")+`<p>进度自动保存在当前浏览器中</p>
    ${oe("close","完成","check","primary")}`,"settings")}function zh(n,t,e){if(!n)return'<span class="motif">✦</span>';const i=["50 0","100 50","50 100","0 50"].filter((s,o)=>n&1<<o),r=i.length===2?`M${i[0]} Q50 50 ${i[1]}`:i.map(s=>"M50 50 L"+s).join(" ");return`<svg class="track" viewBox="0 0 100 100" aria-hidden="true">
    <path d="${r}" stroke="#092339" stroke-width="17" fill="none"/>
    <path d="${r}" stroke="currentColor" stroke-width="10" fill="none"/>
    <path d="${r}" stroke="#fff" opacity=".4" stroke-width="3" fill="none"/>
    ${t?`<g fill="currentColor"><circle cx="50" cy="50" r="21" stroke="#a25f27" stroke-width="3"/>
      ${Array.from({length:8},(s,o)=>`<path transform="rotate(${o*45} 50 50)" d="M45 23 50 11 55 23Z"/>`).join("")}</g>`:e?'<path d="M50 15 61 38 87 41 68 59 73 85 50 72 27 85 32 59 13 41 39 38Z" stroke-linejoin="round" stroke="var(--edge)" stroke-width="5" fill="currentColor"/>':i.length>2?'<circle cx="50" cy="50" r="10" stroke="#15364a" stroke-width="3" fill="currentColor"/>':""}
    </svg>`}function ao(n){rn=n,Lo=null,fr=!1;const t=wr();_s("puzzle",`<header>${In("map","旅行地图","map")}<h2>${t.name}</h2></header>
    <section class="play">
      <aside>${Rr(t.friend)}<div class="advice"><strong>${["露米","墨墨","阿蓝"][t.friend]}</strong>
        <div id="clue" role="status">${t.clue}</div></div>
        ${Ui()?oe("assist",jr[Ui()],"star","small assist"):""}</aside>
      <div class="game">
        <div class="score"><span id="stars"></span><span id="steps"></span><span>最佳 <b id="best"></b></span></div>
        <div class="board" style="--n:${t.size}">${t.initial.map((e,i)=>ri(e)?`<button class="tile" data-action="turn" data-id="${i}"></button>`:`<div class="tile fixed ${e?"":"empty"}" role="img"></div>`).join("")}</div>
        <div class="controls">${oe("undo","撤销","undo")}${oe("retry","重来","restart")}${oe("hint","提示","hint")}</div>
      </div>
    </section>`,".board button"),ci.dataset.location=n,fs()}function fs(){const n=wr(),t=li(),e=yn(n,t.moves),{lit:i,count:r,won:s}=Pn(n,e);return se("#stars").innerHTML=Se("star")+r+" / "+n.stars.length,se("#steps").textContent=t.moves.length+" 步",se("#best").textContent=t.best??"—",se("[data-action=undo]").disabled=!t.moves.length||s,se("[data-action=retry]").disabled=!t.moves.length,se("[data-action=hint]").disabled=s,document.querySelectorAll(".tile").forEach((o,a)=>{const l=e[a],c=a===n.source,u=n.stars.includes(a);o.classList.toggle("lit",i.has(a)),o.classList.toggle("hinted",a===Lo),o.classList.toggle("marked",fr&&n.target[a]!==l),o.dataset.mask!==String(l)&&(o.dataset.mask=l,o.innerHTML=zh(l,c,u));const f=["上","右","下","左"].filter((d,_)=>l&1<<_).join(""),p=c?"太阳":u?"星灯":"旋转光路";o.setAttribute("aria-label",l?p+" "+f+(i.has(a)?" 已亮":" 未亮"):"空地"),ri(l)&&(o.disabled=s)}),se("#clue").textContent=s?"整条光路都亮了！":n.clue,se(".assist")&&(se(".assist").disabled=s||Ui()===2&&t.wind,se(".assist span").textContent=Ui()===1?fr?"收起描线":jr[1]:t.wind?"借风已用":jr[2]),s&&px(),i.size}function dx(){if(Ui()===1)fr=!fr,fs(),fr&&(se("#clue").textContent="粉色边框里的光路还要转动。");else if(Ui()===2){const n=tf($t,rn);Mn(),fs(),Le("light"),qe.open||(se("#clue").textContent="一阵顺风，转好了 "+n.length+" 格！")}}function px(){const n=De().active===rn&&Sc($t,"solved");n&&Mn(),ui(wr().name+"已点亮",`<div class="award">${Se("star")}</div>
    <p>${Mc[rn]} · 完成</p><strong>本次 ${li().moves.length} 步　·　最佳 ${li().best} 步</strong>
    ${n?oe("story","继续故事",null,"primary story-continue"):oe("map","返回地图","map","primary")}
    ${n?"":oe("retry","再玩一次","restart","plain")}`,"reward")}function Hh(){const[n,t]=Cu[De().ending];_s("ending",`<section class="menu"><div class="subtitle">雾里的回信</div>
    <h2>${n}</h2><p>${t}</p>
    <p class="coda">天亮了，露米把汤又热了一遍。这回，大家都在。</p>
    <strong>五站最佳合计　${$t.stages.reduce((e,i)=>e+i.best,0)} 步</strong>
    <div class="actions">${oe("restartStory","重走旅程","restart","primary")}${oe("map","旅行地图","map","secondary")}</div>
    </section>`,".primary")}function mx(){if(qe.open)return Xc();ti==="puzzle"||ti==="story"||ti==="ending"?Sr():ti==="atlas"?hs():Bh()}function Xc(){const n=qe.classList.contains("reward");qe.close(),n&&(De().active===rn?dr():Sr())}function gx(){const n=wr(),{index:t,times:e}=Ec(n,yn(n,li().moves));t<0||(Lo=t,fs(),se("#clue").textContent=`第 ${Math.floor(t/n.size)+1} 行第 ${t%n.size+1} 格，再转 ${e} 次。`,se(".tile.hinted").focus())}function Au(n,t=!1){const e=li();if(t&&!e.moves.length)return;Lo=null;const i=document.querySelectorAll(".tile.lit").length;t&&(n=e.moves.pop());const r=!t&&Du($t,rn,n);Mn();const s=fs();$t.motion&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&se('.tile[data-id="'+n+'"] .track').animate([{transform:"rotate("+(t?90:-90)+"deg)"},{transform:"rotate(0)"}],{duration:155,easing:"ease-out"}),Le(r?"win":s>i?"light":"turn")}function Vh(){document.body.classList.toggle("still",!$t.motion)}function kh(){const n=se("nav [data-action=audio]");n.title=$t.audio?"静音":"开启声音",n.setAttribute("aria-label",n.title),n.innerHTML=Se($t.audio?"sound":"mute"),mr($t)}const $c={start(){$t.started=!0,Mn();const n=De();if(n.active!==null)return n.step===2&&$t.stages[n.active].moves.length&&!$t.stages[n.active].best?ao(n.active):dr();if(!n.route.length)return Qs(0);Sr()},journal:cx,bio:ux,story:dr,commit:Qs,assist:dx,restartStory:hx,read:lx,confirm(){$t.journey=yc(),Qs(0)},next:()=>Si("next"),complete:()=>Si("complete"),short:()=>Tu("."),long:()=>Tu("-"),erase:()=>Si("erase"),window:()=>Si("complete",0),partner:()=>Si("complete",ds(De())),puzzle:()=>wu(De().active),record:()=>Si("solved"),fork:xc,advance(){$c.visit(Ci(De())[0])},guide:fx,home:hs,flight:Oh,close:Xc,settings:Bh,map:Sr,ending:Hh,audio(){$t.audio=!$t.audio,Mn(),kh()},async full(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{yo("当前浏览器无法切换全屏")}},visit(n){const t=De();if(t.route.includes(n))return wu(n);const e=Ci(t);if(!e.includes(n))return yo(t.active!==null?"请先完成"+Re[t.active].name+"的故事":e.length===2?"请先收集树屋和风车的灯号":"请先完成"+Re[e[0]].name);if(e.length===2)return xc();if(t.active===null)return Qs(n);if(t.step===2&&$t.stages[n].moves.length&&!$t.stages[n].best)return ao(n);dr()},turn:Au,undo:()=>Au(null,!0),hint:gx,retry(){li().moves=[],li().wind=!1,Mn(),ao(rn)}};function wu(n){const t=$t.stages[n];t.best&&Pn(Re[n],yn(Re[n],t.moves)).won&&(t.moves=[],t.wind=!1,Mn()),ao(n)}document.addEventListener("fullscreenchange",()=>{const n=se("nav [data-action=full]");n&&(n.outerHTML=Nh())});document.addEventListener("click",n=>{const t=n.target.closest("button");if(!t?.dataset.action||t.disabled)return;mr($t);const e=t.dataset.action;["turn","undo","short","long"].includes(e)||Le("tap"),$c[e](Number(t.dataset.id))});for(const n of["pointerover","focusin"])document.addEventListener(n,t=>{const e=t.target.closest("button");e&&!e.disabled&&!e.contains(t.relatedTarget)&&!e.classList.contains("tile")&&Le("hover")});qe.addEventListener("input",n=>{n.target.type==="range"&&($t[n.target.name]=n.target.valueAsNumber,n.target.style.setProperty("--level",n.target.value+"%"),n.target.nextElementSibling.value=n.target.value+"%",mr($t))});qe.addEventListener("change",n=>{if(n.target.type==="range"){Mn(),Le("light");return}$t[n.target.name]=n.target.checked,Vh(),Mn(),kh(),Le("tap")});qe.addEventListener("cancel",n=>{n.preventDefault(),Xc()});function So(){mr($t),document.removeEventListener("pointerdown",So,!0),document.removeEventListener("keydown",So,!0)}document.addEventListener("pointerdown",So,!0);document.addEventListener("keydown",So,!0);document.addEventListener("pointerdown",()=>document.body.classList.remove("keyboard"));document.addEventListener("keydown",n=>{if(document.body.classList.add("keyboard"),ci.hidden||n.altKey||n.ctrlKey||n.metaKey||qe.open)return;if(n.repeat&&["Enter"," ","Escape"].includes(n.key)){n.preventDefault();return}if(n.key==="Escape"){n.preventDefault(),mx();return}if(ti==="puzzle"&&n.key.toLowerCase()==="z")return $c.undo();if(!n.key.startsWith("Arrow"))return;n.preventDefault();const t=[...document.querySelectorAll("main button:not(:disabled)")],e=document.activeElement,i=+(n.key==="ArrowRight")-+(n.key==="ArrowLeft"),r=+(n.key==="ArrowDown")-+(n.key==="ArrowUp");if(e.matches(".tile")){const s=wr().size,o=Number(e.dataset.id);for(let a=1;a<s;a++){const l=(o%s+i*a+s)%s,c=(Math.floor(o/s)+r*a+s)%s,u=se('button.tile[data-id="'+(c*s+l)+'"]');if(u)return u.focus()}}t[(t.indexOf(e)+i+r+t.length)%t.length]?.focus()});Vh();location.hash==="#story"?hs():Oh();for(const n of["/starlit-town/lantern/atlas.webp","/starlit-town/lantern/friends.webp","/starlit-town/lantern/scenes.webp"]){const t=new Image;t.src=n}
