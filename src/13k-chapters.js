/* ---------- carreira em capítulos e duplas chefe ----------
   car.chap = {n: capítulo atual (6 = todos feitos), g: metas principais feitas, x: extras feitos, c: contadores,
   boss: resultados contra cada chefe, done: capítulos concluídos, intro/out: telas pendentes, skipW, hap}.
   car.sp = chaves das 5 duplas chefe em car.teams (duplas normais do mundo, com estilo próprio).
   O rival da geração fica em 13l-rival.js. */
Object.assign(STY,{
  b1:{n:'MURALHA',boss:1,back:27,net:42,lob:.3,lobNet:.55,smash:.08,vib:.1,drop:.02,ue:.35,pow:-.16,spd:1.07,miss:.25,calm:.62,wk:{t:['drop','chiquita'],d:36,ue:12,sp:.58}},
  b2:{n:'MESTRAS DO GLOBO',boss:2,back:33,net:58,lob:1.35,lobNet:1.5,smash:.15,vib:.2,drop:.04,ue:.7,pow:.1,spd:1.02,miss:.6,calm:.8,wk:{t:['bandeja','smash','vibora','rulo'],d:9,ue:4,sp:.86}},
  b3:{n:'CANHOES',boss:3,back:50,net:76,lob:.02,lobNet:.08,smash:1.4,vib:.1,drop:.03,ue:1.05,pow:.28,spd:.97,miss:.9,calm:.95,kick:1.42,wk:{t:['chiquita','drop'],d:22,ue:7,sp:.64}},
  b4:{n:'VIBORAS DA REDE',boss:4,back:56,net:84,lob:.02,lobNet:.05,smash:.25,vib:1,drop:.16,ue:.72,pow:.08,spd:1.02,miss:.7,calm:.75,die:.34,wk:{t:['lob'],d:32,ue:9,sp:.62}},
  b5:{n:'COMPLETOS',boss:5,back:42,net:72,lob:.16,lobNet:.5,smash:.65,vib:.5,drop:.12,ue:.6,pow:.08,spd:1.02,miss:.6,calm:.75,soft:5,press:1.8,wk:{t:[],d:0,ue:1,sp:1}},
});
const BOSS=[null,
  {nick:'A MURALHA',sk:.95,p:[['BENTO PEDRA','bald','#1b1b1b',1],['CID MURO','bald','#3b2416',3]],k:{shirt:'#8a8f98',shirt2:'#4a4f5a',pat:3,shorts:'#3a3f48',rktC:'#4a4f5a',shoe:'#1b1b1b'},
    s:'DEVOLVEM TUDO DO FUNDO',w:'BOLA CURTA: DEJADA',lose:'NADA PASSA PELA MURALHA'},
  {nick:'AS NUVENS',sk:1.6,p:[['IARA NUVEM','long','#ff9ad8',0],['CELI LUAR','tail','#e0e0e0',2]],k:{shirt:'#bfe6ff',shirt2:'#ffffff',pat:2,shorts:'#ffffff',rktC:'#ff9ad8',shoe:'#7fd0ff'},
    s:'GLOBO ATRAS DE GLOBO',w:'JOGO POR CIMA: BANDEJA E REMATE',lose:'A BOLA AINDA ESTA NO CEU'},
  {nick:'OS CANHOES',sk:2.4,p:[['BRAM TROVAO','short','#c0392b',0],['KURT CANHAO','short','#1b1b1b',1]],k:{shirt:'#23232e',shirt2:'#ff6a1c',pat:1,shorts:'#ff6a1c',rktC:'#ff6a1c',shoe:'#1b1b1b',acc:2,accC:'#ff6a1c'},
    s:'REMATE QUE SAI POR 3',w:'BOLA NO PE: CHIQUITA',lose:'FOI POR 3, DE NOVO'},
  {nick:'AS VIBORAS',sk:3,p:[['ZOE SERPE','tail','#7a2ac8',1],['MAIA VENENO','long','#1b1b1b',3]],k:{shirt:'#1fae4a',shirt2:'#5a1a8a',pat:2,shorts:'#5a1a8a',rktC:'#5a1a8a',shoe:'#1fae4a',acc:1,accC:'#d8ff5a'},
    s:'REDE E VIBORA NO VIDRO',w:'GLOBO FUNDO NAS COSTAS',lose:'O VENENO FEZ EFEITO'},
  {nick:'OS REIS',sk:3.45,p:[['AXEL COROA','short','#1b1b1b',0],['NOEL REAL','short','#d9a441',4]],k:{shirt:'#ffffff',shirt2:'#ffd23f',pat:3,shorts:'#1b1b2a',rktC:'#ffd23f',shoe:'#ffd23f',acc:1,accC:'#ffd23f'},
    s:'SEM BURACOS, LEEM QUEM REPETE',w:'FAIXA AZUL TREME SOB PRESSAO',lose:'O TRONO TEM DONO'}];
/* metas: g = principais (todas valem), x = extras; ev = torneios em que o chefe aparece; rd = duplas restantes na fase */
const CHAP=[null,
  {n:'REGIONAL',city:'CHAPECO',cash:4000,hap:3,rd:4,ev:{BR:['CH','OP'],EU:['BR','SI','GO']},at:'SEMI DE CHALLENGER E OPEN',t:['TODO MUNDO COMECA EM ALGUM LUGAR.','VOCE COMECA AQUI.'],
    g:[['tit','GANHAR 2 TORNEIOS'],['boss']],x:[['w6','VENCER 6 PARTIDAS'],['learn','APRENDER UM GOLPE NOVO'],['clean','VENCER SEM PERDER GAME']]},
  {n:'TOP 10 DO BPT',city:'FLORIPA',cash:8000,hap:3,rd:4,ev:{BR:['OP','MS','MF'],EU:['BR','SI','GO']},at:'SEMI DE OPEN E MASTER',t:['O CIRCUITO JA SABE SEU NOME.','AGORA QUER SABER SE FOI SORTE.'],
    g:[['top','TOP 10 DEPOIS DA SEMANA 10'],['boss']],x:[['ms','GANHAR UM BPT MASTER'],['rv','VENCER O RIVAL'],['perk','ESCOLHER UMA HABILIDADE']]},
  {n:'EUROPA',city:'MADRI',cash:15000,hap:4,rd:4,ev:{BR:['MS','MF'],EU:['BR','SI','GO','P2']},at:'SEMI: MASTER, SILVER, GOLD',t:['OUTRO PAIS, OUTRA BOLA,','O MESMO FRIO NA BARRIGA.'],
    g:[['gira','ENTRAR NA GIRA EUROPEIA'],['semi','SEMI NUM TORNEIO DA GIRA'],['boss']],x:[['gold','FINAL NUM GOLD OU MAIOR'],['rv','VENCER O RIVAL NA GIRA'],['chem','QUIMICA 100% COM PARCEIRO']]},
  {n:'PRIMEIRO MAJOR',city:'PARIS',cash:40000,hap:5,rd:4,ev:{BR:['MS','MF'],EU:['GO','P2','P1','MA']},at:'SEMI: GOLD, P2, P1 E MAJOR',t:['QUATRO LETRAS NO CARTAZ','SEPARAM OS BONS DOS ETERNOS.'],
    g:[['major','GANHAR UM MAJOR'],['boss']],x:[['p1','GANHAR UM P1'],['nv3','3 GOLPES NO NIVEL 3'],['rv','VENCER O RIVAL']]},
  {n:'NUMERO 1',city:'BARCELONA',cash:80000,hap:7,rd:2,ev:{BR:['MS','MF'],EU:['P2','P1','MA','FI']},at:'FINAL: P2, P1, MAJOR, FINALS',t:['SO FALTA UM DEGRAU.','E ELE JA TEM DONO.'],
    g:[['n1','DUPLA NUMERO 1 DO MUNDO'],['boss'],['duel','DUELO FINAL COM O RIVAL']],x:[['fin','GANHAR O FINALS'],['lead','PLACAR A FRENTE DO RIVAL'],['t20','20 TITULOS NA CARREIRA']]}];
const goalTxt=(n,g)=>g[0]==='boss'?'VENCER '+BOSS[n].nick:g[1];
const EU_CODES=['BR','SI','GO','P2','P1','MA','FI'];
const trs=f=>(car.trophies||[]).filter(f).length;
const chN=()=>car&&car.chap?car.chap.n:0;
/* ---- criação e migração ---- */
function specAdd(ps,sk,st,age){const ids=ps.map(q=>{car.players.push({n:q[0],age,hs:q[1],hair:q[2],skin:q[3],sk,st,pts:Math.round(30+Math.pow(sk,2.6)*140),sp:1});return car.players.length-1});car.teams.push(ids);return car.teams.length-1}
function chapFirst(){ /* em que capítulo uma carreira antiga entra */
  const nat=trs(t=>CATS[t.c]&&CATS[t.c].nat),eu=trs(t=>EU_CODES.includes(t.c));
  if(trs(t=>t.c==='MA'))return 5;
  if(eu||car.circ==='EU')return eu&&car.circ==='EU'&&myTeamPos()<=24?4:3;
  if(nat&&(car.bptFinal>0&&car.bptFinal<=10||bptOf(-1)>0&&car.week>=4&&bptPos()<=10))return 3;
  return nat?2:1;
}
function chapInit(n){
  const C=car.chap;C.n=n;C.g={};C.x={};C.c={w:0,ln:n<6?learnN():0};if(n>5)return;C.intro=1;
  for(const g of CHAP[n].g)if(g[0]!=='boss'&&chapTest(g[0]))C.g[g[0]]=1;
  for(const x of CHAP[n].x)if(chapState(x[0]))C.x[x[0]]=2;               /* 2 = já tinha, sem prêmio */
}
function chapEnsure(){
  if(!car||!car.teams||!car.players)return;
  if(!car.sp){circEnsure();carEnsure();car.sp=[];for(let n=1;n<=5;n++){const B=BOSS[n];car.sp.push(specAdd(B.p,B.sk,'b'+n,26+n))}}
  if(!car.rv)rivalBorn();
  if(!car.chap){const n=chapFirst();car.chap={v:1,n,g:{},x:{},c:{},boss:{},done:{},hap:0};for(let i=1;i<n;i++)car.chap.done[i]=2;chapInit(n)}
  const C=car.chap;for(const k of['g','x','c','boss','done'])if(!C[k])C[k]={};
}
const _depthChap=depthEnsure;
depthEnsure=function(){_depthChap();chapEnsure()};
/* ---- condições ---- */
const learnN=()=>car.skl?SKL.filter(s=>s.at&&car.skl[s.k]&&car.skl[s.k].l>0).length:0;
/* principais: valem para sempre depois de cumpridas */
function chapTest(k){
  if(k==='tit')return trs(()=>true)>1;
  if(k==='top')return car.circ==='EU'||car.bptFinal>0&&car.bptFinal<=10||car.week>=10&&bptOf(-1)>0&&bptPos()<=10;
  if(k==='gira')return car.circ==='EU'||trs(t=>EU_CODES.includes(t.c))>0;
  if(k==='semi')return trs(t=>EU_CODES.includes(t.c))>0;
  if(k==='major')return trs(t=>t.c==='MA')>0;
  if(k==='n1')return myRank()===1||myTeamPos()===1;   /* o parceiro soma os mesmos pontos: vale a dupla */
  return false}
/* extras que dependem de um estado, não de um acontecimento */
function chapState(k){
  if(k==='perk')return Object.keys(car.perks||{}).length>0;
  if(k==='nv3')return !!car.skl&&SKL.filter(s=>car.skl[s.k]&&car.skl[s.k].l===3).length>=3;
  if(k==='chem')return car.chem>=.995;
  if(k==='lead')return car.rv&&car.rv.w>car.rv.l;
  if(k==='t20')return trs(()=>true)>=20;
  if(k==='learn')return !!car.skl&&learnN()>=SKL.filter(s=>s.at).length;
  return false}
function chapX(k){const C=car.chap;if(C.n>5||C.x[k]||!CHAP[C.n].x.some(x=>x[0]===k))return;C.x[k]=1;const v=Math.round(CHAP[C.n].cash*.2/50)*50;car.money+=v;C.c.xc=(C.c.xc||0)+v;pushNews('EXTRA DO CAPITULO +'+money$(v))}
function chapCheck(){
  if(!car||!car.chap||car.chap.n>5||car.retired)return;
  const C=car.chap,K=CHAP[C.n];
  for(const g of K.g)if(!C.g[g[0]]&&chapTest(g[0])){C.g[g[0]]=1;pushNews('OBJETIVO CUMPRIDO: '+g[1])}
  for(const x of K.x)if(!C.x[x[0]]&&(x[0]==='learn'?learnN()>(C.c.ln||0):x[0]==='w6'?C.c.w>=6:chapState(x[0])))chapX(x[0]);
  if(K.g.every(g=>C.g[g[0]]))chapDone();
}
function chapDone(){
  const C=car.chap,n=C.n,K=CHAP[n],xs=K.x.filter(x=>C.x[x[0]]).length;
  C.done[n]=1;car.money+=K.cash;C.hap=(C.hap||0)+K.hap;C.out={n,cash:K.cash,hap:K.hap,xs,xc:C.c.xc||0};
  pushNews('CAPITULO '+n+' CONCLUIDO: '+K.n);if(typeof grantItem==='function')grantItem('cap'+n);
  chapInit(n+1);store();
}
const _happyChap=happy;
happy=function(){const v=_happyChap();return car&&car.chap?clamp(v+(car.chap.hap||0),0,100):v};
/* ---- chefe no torneio ---- */
const bossOf=k=>{const i=car&&car.sp?car.sp.indexOf(k):-1;return i+1};
const isBoss=k=>k>=0&&bossOf(k)>0&&bossOf(k)===chN()&&!car.chap.g.boss;
function bossHere(o){const C=car.chap;return !!C&&C.n<=5&&!C.g.boss&&C.skipW!==car.week&&(CHAP[C.n].ev[car.circ]||[]).includes(o.code)}
/* põe a dupla k no bloco da chave que cruza com você quando restarem m duplas */
function drawPut(t,k,m,busy){
  const S=t.cur.length,me=t.cur.indexOf(-1),B=S/m;if(B<1)return false;
  const s0=(Math.floor(me/B)^1)*B,at=t.cur.indexOf(k);if(at>=s0&&at<s0+B)return true;
  let j=s0;for(let i=s0;i<s0+B;i++)if(!(busy||[]).includes(t.cur[i])){j=i;break}
  if((busy||[]).includes(t.cur[j]))return false;
  if(at>=0)t.cur[at]=t.cur[j];t.cur[j]=k;return true}
const _enterChap=enterTour;
enterTour=function(){
  const W_=weekInfo(),bs=bossHere(W_);_enterChap();const t=car.tour;if(!t)return;
  const C=car.chap,k=bs?car.sp[C.n-1]:-1;if(bs&&drawPut(t,k,CHAP[C.n].rd,[]))t.boss=k;
  rivalEnter(t,bs?CHAP[C.n].rd:0,k);
  car.usedKeys=t.cur.filter(q=>q>=0);store();
};
/* enquanto você está vivo na chave, o chefe chega ao encontro marcado; o rival tem um empurrão */
let liveT=null;
const _playChap=playRound;
playRound=function(t){liveT=t===car.tour&&t.mine===-1?t:null;try{_playChap(t)}finally{liveT=null}};
const _simChap=simMatch;
simMatch=function(a,c){
  if(liveT&&a>=0&&c>=0){const B=liveT.boss;if(B===a||B===c)return B;const R_=liveT.rvK;if(R_===a||R_===c){const o=R_===a?c:a;return Math.random()<(liveT.rvSure?1:Math.min(.95,winP(R_,o)+.3))?R_:o}}
  return _simChap(a,c)};
const _pairChap=pairObj;
pairObj=function(k){const o=_pairChap(k),B=BOSS[bossOf(k)];if(B){o.boss=bossOf(k);o.c=B.k.shirt;o.pat=B.k.pat;o.kit=B.k}else if(car.rv&&k===car.rv.k){o.kit=RV_KIT[car.rv.kit]||RV_KIT[0];o.c=o.kit.shirt;o.pat=o.kit.pat}return o};
const _setupChap=setupTeams;
setupTeams=function(id,skill){_setupChap(id,skill);P.forEach(p=>{p.slow=0});const kt=typeof id==='object'&&id&&id.kit;if(!kt)return;
  for(const p of[P[2],P[3]])Object.assign(p,kt);
  if(id.s==='b5'){P[3].acc=0;P[3].band='#3fa0ff';P[3].skill=Math.max(.3,skill-.8)}else if(!kt.acc)P[2].band=P[3].band=null};
/* ---- estilo próprio na quadra ---- */
const styOf=p=>STY[p.style]||STY.equil;
const _stressChap=stressOf;
stressOf=function(p){const v=_stressChap(p),S=p.team===1&&!demo?styOf(p):null;return S&&S.calm&&!(S.wk.t.includes(lastShot.type))?v*S.calm:v};
const _afterChap=afterHit;
afterHit=function(p){_afterChap(p);if(p.team!==0||demo)return;
  for(const q of[P[2],P[3]]){const S=styOf(q);q.slow=0;if(S.boss&&S.wk.t.includes(lastShot.type)){q.readDelay+=S.wk.d;q.slow=S.wk.sp}else if(S.soft&&q===P[3])q.readDelay+=6}};
const styUe={};for(const k in STY)styUe[k]=STY[k].ue;
const _aiHitChap=aiHit;
aiHit=function(p){
  const S=p.team===1?styOf(p):null;if(!S||!S.boss)return _aiHitChap(p);
  const wk=S.wk.t.includes(lastShot.type),pw=S.pow,sm=S.smash;if(wk){S.pow=-.4;S.smash*=.3}   /* no ponto fraco, a devolução sai mole */
  S.ue=styUe[p.style]*(wk?S.wk.ue:1)*(S.soft&&p===P[3]?S.soft*(pressure?S.press:1):1);
  _aiHitChap(p);S.ue=styUe[p.style];S.pow=pw;S.smash=sm;if(lastHitter!==p)return;
  if(S.kick&&b.spin==='kick')b.kickV*=S.kick;
  if(S.die&&(lastShot.type==='vibora'||lastShot.type==='bandeja'))lastShot.dieAI=S.die;
};
const _eventChap=onEvent;
onEvent=function(e,v){if(e==='wall'&&v!=='fence'&&lastShot.dieAI&&b.bounces===1&&b.lastTeam===1){const k=1-lastShot.dieAI;b.vx*=k;b.vy*=k;if(b.vz>0)b.vz*=k;lastShot.dieAI=0}return _eventChap(e,v)};
/* ---- resultado de cada jogo ---- */
let spMsg=null;
const _doneChap=tourMatchDone;
tourMatchDone=function(win,sim){
  const t=car.tour,o=tourOpp(),n=chN(),bs=isBoss(o),rv=!!car.rv&&o===car.rv.k,clean=win&&games[1]===0;spMsg=null;
  const inj=_doneChap(win,sim),C=car.chap;if(!C)return inj;
  if(n<=5){
    if(win){C.c.w=(C.c.w||0)+1;if(clean)chapX('clean')}
    if(bs){const h=C.boss[n]||(C.boss[n]={w:0,l:0});h[win?'w':'l']++;t.bossR=win?'w':'l';spMsg=win?'CHEFE VENCIDO!':'CHEFE LEVOU ESSA';
      if(win){C.g.boss=1;pushNews(BOSS[n].nick+': CHEFE VENCIDO!');if(typeof grantItem==='function')grantItem('chefe'+n)}
      else{C.skipW=car.week+1;pushNews(BOSS[n].nick+': '+BOSS[n].lose)}}
    if(t.champ!==undefined&&!t.alive){const idx=t.R-(t.res[-1]||0),eu=!CATS[t.code].nat;
      if(eu&&idx<=2&&n===3)C.g.semi=1;if(['GO','P2','P1','MA','FI'].includes(t.code)&&idx<=1)chapX('gold');
      if(t.champ===-1){if(t.code==='MS'||t.code==='MF')chapX('ms');if(t.code==='P1')chapX('p1');if(t.code==='FI')chapX('fin')}}
  }
  if(rv)rivalDone(win,t,o);
  chapCheck();store();return inj};
const _linesChap=careerResultLines;
careerResultLines=function(win,rn,inj){_linesChap(win,rn,inj);if(spMsg&&resLines.length<4)resLines.push(spMsg);spMsg=null};
const _weekChap=nextWeek;
nextWeek=function(a){_weekChap(a);rivalWeek();chapCheck();store()};
const _seasonChap=newSeason;
newSeason=function(){const was=car.circ;_seasonChap();rivalSeason(was);chapCheck();store()};
/* chefes e rival não se aposentam nem mudam de nível com a idade */
const _ageChap=ageSeason;
ageSeason=function(){const keep=car.players.map((p,i)=>p.sp?[i,{...p}]:null).filter(Boolean);for(const[i]of keep)car.players[i].age=20;_ageChap();for(const[i,o]of keep){const pts=car.players[i].pts;Object.assign(car.players[i],o,{pts,age:o.sp===2?car.age:o.age})}};
/* ---------- telas ---------- */
const CH_MODES=['cchap','ccapin','ccapout','cvs','crivend'];
const isChM=m=>CH_MODES.includes(m);
let chSel=1,vsOpp=-1;
function openChap(){chapEnsure();mode='cchap';chSel=Math.min(5,car.chap.n);uiFocus=null}
/* tela pendente ao voltar para a carreira; confronto especial antes do jogo */
let chPrev='';
function chapTick(){
  if(!car||!car.chap||car.retired){chPrev=mode;return}
  if(mode==='career'&&!creatingSlot){
    if(chPrev!=='career')chapCheck();const C=car.chap;
    if(car.rv&&car.rv.end===1){mode='crivend';uiFocus=null}
    else if(C.out){mode='ccapout';uiFocus=null;fx.length=0;fxConfetti();sfx.fanfare()}
    else if(C.intro&&C.n<=5){mode='ccapin';uiFocus=null}
  }else if(mode==='ctour'&&car.tour&&car.tour.alive&&car.tour.cur.length>1){const t=car.tour,o=tourOpp();if(t.vs!==t.r&&(isBoss(o)||car.rv&&o===car.rv.k)){t.vs=t.r;vsOpp=o;t.line=isBoss(o)?'':rivalLine();mode='cvs';uiFocus=null;sfx.point(1)}}
  chPrev=mode;
}
const _updChap=update;
update=function(){const m=mode;_updChap();if(mode===m&&isChM(m)&&!sharing)chapInput();chapTick()};
function chapInput(){
  if(mode==='ccapout')stepFx();
  if(uiTap())return;if(uiInput())return;
  if(back()||prs(menu,'start')){if(mode==='cchap'){mode='career';uiFocus=null}else{const h=uiHits.find(h=>h.id==='ok');if(h)h.act()}}}
const _tovChap=tovMode;
tovMode=function(){if(isChM(mode)){if(tovState!=='ui'&&tov){tovState='ui';tov.dataset.m='ui'}}else _tovChap()};
const _innerChap=renderInner;
renderInner=function(){
  if(!isChM(mode)||!car||!car.chap)return _innerChap();
  hi(()=>{uiBegin();uiBg();({cchap:drawChap,ccapin:drawCapIn,ccapout:drawCapOut,cvs:drawVs,crivend:drawRivEnd})[mode]();uVignette();uiEnd()})};
/* ---- figuras ---- */
const thumbP=(o,team)=>Object.assign({team,moving:false,anim:0,lefty:false,band:null,acc:0,shoe:null,rktC:null,pat:0,homeX:50},o);
function duoLook(k,team){
  if(k<0){const me=meLook(team),q=PL_(car.partner);return[me,thumbP({shirt:me.shirt,shirt2:me.shirt2,shirt3:me.shirt3,shirt4:me.shirt4,pat:me.pat,shorts:me.shorts,hair:q.hair,skin:typeof q.skin==='number'?SKINS[q.skin]:q.skin,hs:q.hs,band:'#ffd23f'},team)]}
  const o=pairObj(k),kt=o.kit||{shirt:o.c,shirt2:'#24305e',pat:o.pat,shorts:'#24305e'};
  return o.p.map((q,i)=>thumbP({...kt,hs:q[1],hair:q[2],skin:typeof q[3]==='number'?SKINS[q[3]]:q[3],...(bossOf(k)===5&&i?{acc:0,band:'#3fa0ff'}:{})},team))}
function drawFig(p,x,y,s,sil){const c=rigThumb(p);let g=c;
  if(sil)g=uCache('sil'+sil+[p.shirt,p.hs,p.hair,p.team].join(),RG,RG,()=>{cx.drawImage(c,0,0);cx.globalCompositeOperation='source-in';cx.fillStyle=sil;cx.fillRect(0,0,RG,RG);cx.globalCompositeOperation='source-over'});
  else ellH(x,y,15*s,4*s,'rgba(4,8,30,.45)');
  cx.imageSmoothingEnabled=false;cx.drawImage(g,Math.round(x-RGX*s),Math.round(y-RGY*s),RG*s,RG*s)}
/* cenário do capítulo: a cidade, a quadra e o marco de cada fase */
function chapScene(n,X,Y,won){
  const K=CHAP[n];Rh(X-2,Y-2,292,204,'#05071a');cx.drawImage(sceneCanvas(K.city),X,Y,288,160);
  cx.save();cx.beginPath();cx.rect(X,Y,288,200);cx.clip();
  const tint=['','rgba(255,170,70,.13)','rgba(60,170,255,.1)','rgba(255,90,60,.12)','rgba(170,60,220,.16)','rgba(20,10,60,.28)'][n];Rh(X,Y,288,160,tint);
  /* quadra em primeiro plano, com vidro */
  Rh(X,Y+128,288,72,'#1c4cae');for(let j=0;j<72;j+=2)Rh(X,Y+128+j,288,1,j%4?'rgba(255,255,255,.03)':'rgba(0,0,0,.05)');
  Rh(X,Y+128,288,2,'#e8fbff');for(let i=0;i<=288;i+=48)Rh(X+i-1,Y+72,2,58,'rgba(200,230,255,.55)');Rh(X,Y+72,288,2,'rgba(232,251,255,.75)');Rh(X,Y+74,288,54,'rgba(150,210,255,.13)');
  for(let i=0;i<6;i++)gPoly(cx,[[X+14+i*48,Y+126],[X+22+i*48,Y+126],[X+40+i*48,Y+76],[X+32+i*48,Y+76]],'rgba(255,255,255,.1)');
  Rh(X,Y+160,288,2,'#dfe8ff');gPoly(cx,[[X+141,Y+162],[X+147,Y+162],[X+152,Y+200],[X+136,Y+200]],'#dfe8ff');
  if(!won){ /* o chefe espera do outro lado do vidro */
    const D=duoLook(car.sp[n-1],1);drawFig(D[0],X+118,Y+126,1.5,'#0b1030');drawFig(D[1],X+170,Y+126,1.5,'#0b1030');
    for(const x of[X+118,X+170]){Rh(x-3,Y+66,2,2,RED);Rh(x+2,Y+66,2,2,RED)}}
  else for(let i=0;i<14;i++){const a=i/14*Math.PI*2+frame*.006;gPoly(cx,[[X+144,Y+78],[X+144+Math.cos(a)*240,Y+78+Math.sin(a)*240],[X+144+Math.cos(a+.2)*240,Y+78+Math.sin(a+.2)*240]],'rgba(255,214,80,.13)')}
  const M=duoLook(-1,won?1:0);
  if(won){drawFig(M[0],X+76,Y+190,2);drawFig(M[1],X+212,Y+190,2);uTrophy(X+112,Y+76,4,n>=4?'#ff9ae8':ACC)}
  else{drawFig(M[0],X+56,Y+196,2);drawFig(M[1],X+232,Y+196,2)}
  cx.restore();Rh(X,Y,288,1,'rgba(255,255,255,.4)');
}
function checkBox(x,y,on){Rh(x,y,12,12,'#05071a');Rh(x+1,y+1,10,10,on?'#1c6a3a':'#232c60');if(on){lineH(x+3,y+6,x+5,y+8,WHITE,2);lineH(x+5,y+8,x+9,y+3,WHITE,2)}}
function chapGoals(n,y,live){
  const K=CHAP[n],C=car.chap,cur_=n===C.n,all=n<C.n;
  uPanel(6,y,308,K.g.length*18+K.x.length*18+58,'#1a2254',ACC);uT('OBJETIVOS',16,y+9,ACC);uT(money$(K.cash)+'  +'+K.hap+' FELICIDADE',304,y+9,GRN,'right');
  let yy=y+26;for(const g of K.g){const on=all||cur_&&!!C.g[g[0]];checkBox(16,yy-2,on);uT(goalTxt(n,g),36,yy,on?GRN:WHITE);yy+=18}
  yy+=4;uT('EXTRAS',16,yy,BLU);uT(money$(CHAP[n].cash*.2)+' CADA',304,yy,MUT,'right');yy+=16;
  for(const x of K.x){const on=cur_&&!!C.x[x[0]];checkBox(16,yy-2,on);uT(x[1],36,yy,on?GRN:MUT);if(live&&cur_&&x[0]==='w6'&&!on)uT((C.c.w||0)+'/6',304,yy,MUT,'right');yy+=18}
  return y+K.g.length*18+K.x.length*18+58}
function bossCard(n,y){
  const B=BOSS[n],C=car.chap,h=C.boss[n]||{w:0,l:0},won=n<C.n||n===C.n&&C.g.boss;uPanel(6,y,308,92,'#2a1230',won?GRN:RED);
  const D=duoLook(car.sp[n-1],1);cx.save();cx.beginPath();cx.rect(8,y+2,104,88);cx.clip();Rh(8,y+2,104,88,'#140a1e');drawFig(D[0],38,y+82,1.6);drawFig(D[1],82,y+82,1.6);cx.restore();
  uT('DUPLA CHEFE',120,y+9,RED);uT(won?'VENCIDA':h.l?h.l+(h.l>1?' DERROTAS':' DERROTA'):'',304,y+9,won?GRN:MUT,'right');uT(B.nick,120,y+23,WHITE,'left',12);
  wrap(B.s,23).slice(0,2).forEach((l,i)=>uT(l,120,y+42+i*11,MUT));wrap('FRACO: '+B.w,23).slice(0,2).forEach((l,i)=>uT(l,120,y+66+i*11,ACC))}
function okBtn(y,lab,act){const f=uiHit('ok',30,y,260,36,act);uBtn(30,y,260,36,lab,ACC,f)}
function drawCapIn(){
  const n=car.chap.n,K=CHAP[n];if(!K){mode='career';return}
  uT('CAPITULO '+n,160,12,MUT,'center');uT(K.n,160,26,ACC,'center',16);chapScene(n,16,52,false);
  K.t.forEach((l,i)=>uT(l,160,264+i*14,WHITE,'center'));const y=chapGoals(n,298);
  uT('CHEFE NA '+CHAP[n].at,160,y+12,RED,'center');okBtn(526,'COMECAR',()=>{car.chap.intro=0;store();mode='career';carTab=0;uiFocus=null;sfx.game()});
}
function drawCapOut(){
  const o=car.chap.out;if(!o){mode='career';return}const K=CHAP[o.n],nx=CHAP[o.n+1];
  uT('CAPITULO '+o.n+' CONCLUIDO',160,12,GRN,'center');uT(K.n,160,26,ACC,'center',16);chapScene(o.n,16,52,true);
  uPanel(6,266,308,112,'#1a2254',ACC);uT('RECOMPENSA',160,276,ACC,'center');
  [['PREMIO DO CAPITULO','+'+money$(o.cash),GRN],['EXTRAS '+o.xs+'/3',o.xc?'+'+money$(o.xc):'-',o.xc?GRN:MUT],['FELICIDADE','+'+o.hap,'#ff9ac8'],['SALDO',money$(car.money),WHITE]].forEach(([l,v,c],i)=>{uT(l,20,298+i*19,WHITE);uT(v,300,298+i*19,c,'right')});
  if(nx){uPanel(6,388,308,60,'#141a40','#3a4488');uT('PROXIMO CAPITULO',160,400,MUT,'center');uT((o.n+1)+'  '+nx.n,160,420,WHITE,'center',12)}
  else{uPanel(6,388,308,88,'#3a2a10',ACC);uT('LENDA DO PADEL',160,402,ACC,'center',16);uT('VOCES CONQUISTARAM TUDO.',160,430,WHITE,'center');uT('A CARREIRA SEGUE ATE A APOSENTADORIA',160,448,MUT,'center')}
  fx.forEach(f=>{if(f.k==='c'){cx.globalAlpha=Math.min(1,f.t/f.T*2);cx.fillStyle=f.col;cx.fillRect(Math.round(f.sx),Math.round(f.sy),(frame+f.ph*10)%8<4?4:1,3);cx.globalAlpha=1}});
  okBtn(504,'CONTINUAR',()=>{car.chap.out=null;fx.length=0;store();mode='career';carTab=0;uiFocus=null});
}
function drawChap(){
  const C=car.chap;uGrad(0,0,320,38,'#1a2254','#070a1e',4);Rh(0,38,320,2,ACC);const fb=uiHit('back',0,0,44,38,()=>{mode='career';uiFocus=null});uT('<',14,12,fb?ACC:WHITE,'left',16);uT('CAPITULOS',48,12,ACC,'left',16);uT(Math.min(5,C.n-1)+'/5',306,15,GRN,'right');
  for(let i=1;i<=5;i++){const x=6+(i-1)*62,on=chSel===i,dn=C.done[i],f=uiHit('cp'+i,x,46,60,30,()=>{chSel=i;sfx.ui()});uPanel(x,46,60,30,on?'#2b3a86':'#141a40',on?ACC:dn?GRN:'#3a4488');uT(String(i),x+(dn?20:30),57,on?ACC:dn?GRN:i===C.n?WHITE:'#5a6294','center');if(dn)checkBox(x+32,55,true);if(f)uFocus(x,46,60,30)}
  const n=chSel,K=CHAP[n],lock=n>C.n;uT(K.n,160,88,lock?'#6a72a8':WHITE,'center',16);
  Rh(62,110,196,112,'#05071a');cx.drawImage(sceneCanvas(K.city),64,112,192,106);if(lock){Rh(64,112,192,106,'rgba(5,7,26,.78)');uT('EM BREVE',160,160,MUT,'center')}else if(C.done[n])uT(C.done[n]===2?'JA SUPERADO':'CONCLUIDO',160,206,GRN,'center');
  const y=chapGoals(n,232,true);if(!lock)bossCard(n,y+8);
  if(!lock&&n===C.n&&!C.g.boss)uT('CHEFE NA '+K.at,160,y+110,RED,'center');
  if(C.n>5)uT('TODOS OS CAPITULOS CONCLUIDOS',160,y+110,GRN,'center');
}
/* ---- confronto ---- */
function drawVs(){
  const k=vsOpp,bs=bossOf(k)===chN()&&bossOf(k)>0&&!(car.rv&&k===car.rv.k),t=car.tour;if(!t||k<0){mode='ctour';return}
  const B=bs?BOSS[bossOf(k)]:null,o=pairObj(k),c1=bs?'#5a1220':'#4a1450',h=bs?(car.chap.boss[chN()]||{w:0,l:0}):car.rv;
  uGrad(0,0,320,300,shd(c1,-.35),c1,8);gPoly(cx,[[0,300],[320,244],[320,576],[0,576]],'#0d1a4c');for(let i=0;i<9;i++){const x=((i*47+frame*2)%380)-40;gPoly(cx,[[x,20],[x+3,20],[x-33,240],[x-36,240]],'rgba(255,255,255,.05)')}
  gLine(cx,[0,299],[320,243],ACC);gLine(cx,[0,301],[320,245],'#7a5a10');
  uT(bs?'DUPLA CHEFE':'RIVAL DA SUA GERACAO',160,12,bs?'#ff9a8a':'#ff9ae8','center');uT(bs?B.nick:o.n,160,28,WHITE,'center',16);uT(bs?o.n:t.city+'  '+ROUNDN(t.cur.length),160,50,MUT,'center');
  const D=duoLook(k,1),M=duoLook(-1,1);drawFig(D[0],104,226,3);drawFig(D[1],216,218,3);
  Rh(136,252,48,34,'#05071a');uBevel(138,254,44,30,RED,.2);uT('VS',161,262,WHITE,'center',16);
  drawFig(M[0],110,400,2);drawFig(M[1],210,392,2);uT(teamKeyName(-1),160,410,ACC,'center');
  uPanel(6,426,308,80,'#141a40',bs?RED:'#ff9ae8');
  if(bs){uT('SCOUT',16,435,ACC);uT(h.l?'REVANCHE  '+h.l+'D':'PRIMEIRO DUELO',304,435,MUT,'right');uT(B.s,16,452,WHITE);wrap('PONTO FRACO: '+B.w,35).slice(0,2).forEach((l,i)=>uT(l,16,470+i*13,GRN))}
  else{uT('CONFRONTO '+h.w+'V '+h.l+'D',16,435,ACC);uT(STY[o.s].n,304,435,MUT,'right');wrap('"'+(t.line||rivalLine())+'"',35).slice(0,3).forEach((l,i)=>uT(l,16,454+i*14,WHITE))}
  okBtn(518,'IR PARA O JOGO',()=>{mode='ctour';cur=0;uiFocus=null;sfx.game()});
}
/* ---- na tela principal: uma faixa; na aba carreira: dois cartões ---- */
const _weekTab=drawTabWeek;
drawTabWeek=function(){_weekTab();const C=car.chap;if(!C)return;
  const n=C.n,f=uiHit('cap',6,352,308,20,openChap);uPanel(6,352,308,20,'#1a2254',ACC);
  if(n>5)uT('LENDA: 5 CAPITULOS CONCLUIDOS',16,358,ACC);else{uT('CAP '+n+' '+CHAP[n].n,16,358,ACC);CHAP[n].g.forEach((g,i)=>{const x=284-(CHAP[n].g.length-i)*14;Rh(x,357,10,10,'#05071a');Rh(x+1,358,8,8,C.g[g[0]]?GRN:'#2f3a78')})}
  uT('>',304,358,WHITE,'right');if(f)uFocus(6,352,308,20);
  if(bossHere(weekInfo())){Rh(38,110,64,18,'#05071a');uBevel(39,111,62,16,'#c0302a',.2);uT('CHEFE',70,115,WHITE,'center')}
};
const _careerTab=drawTabCareer;
drawTabCareer=function(){_careerTab();const C=car.chap,rv=car.rv;if(!C||!rv)return;
  const n=Math.min(5,C.n),f=uiHit('ccap',6,402,151,92,openChap);uPanel(6,402,151,92,'#1a2254',ACC);uT(C.n>5?'CAPITULOS':'CAPITULO '+n,81,411,ACC,'center');uT(C.n>5?'CONCLUIDOS':CHAP[n].n,81,427,WHITE,'center');
  if(C.n<=5)CHAP[n].g.forEach((g,i)=>{checkBox(16,442+i*16,!!C.g[g[0]]);uT(goalShort(n,g[0]),34,444+i*16,C.g[g[0]]?GRN:MUT)});if(f)uFocus(6,402,151,92);
  uPanel(163,402,151,92,'#2a1230','#ff9ae8');uT('RIVAL',238,411,'#ff9ae8','center');uT(teamKeyName(rv.k).slice(0,17),238,427,WHITE,'center');uT(rv.w+'V  '+rv.l+'D',238,444,rv.w>rv.l?GRN:rv.w<rv.l?RED:MUT,'center',16);uT(rivalRank(),238,470,MUT,'center')};
const goalShort=(n,k)=>k==='boss'?BOSS[n].nick:({tit:'2 TITULOS',top:'TOP 10',gira:'NA GIRA',semi:'UMA SEMI',major:'UM MAJOR',n1:'NUMERO 1',duel:'DUELO FINAL'})[k];
const _tourScr=drawCTour;
drawCTour=function(){_tourScr();const o=tourOpp(),bs=o>=0&&isBoss(o),rv=car.rv&&o===car.rv.k;if(!bs&&!rv)return;
  R(4,102,152,13,bs?'#5a1220':'#4a1450');txt(bs?'CHEFE: '+BOSS[chN()].nick:'SEU MAIOR RIVAL',80,105,WHITE,'center')};
