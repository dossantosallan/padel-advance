#!/usr/bin/env python3
"""Bateria de testes do Padel Advance. Rode antes de publicar:

    python3 tools/test.py

1. Gera o build (index.html e dist/padel.html).
2. Lógica sem navegador (Node): temporadas de carreira inteiras, aposentadoria,
   lições da escola e duração dos ralis.
3. Navegador (Chromium, iPhone simulado): direcional nas 4 direções em todos os tamanhos
   de botão, em retrato, paisagem e tela cheia; botões A/B; todas as telas sem erro.
Precisa de node e do pacote python playwright. Sai com código 1 se algo falhar."""
import os,sys,json,subprocess,tempfile,shutil,threading,http.server,socketserver,functools
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
results=[]
def check(name,ok,info=''):
    results.append((name,ok,info));print(('PASS ' if ok else 'FAIL ')+name+(' — '+info if info else ''),flush=True)

# ---------- 1. build ----------
r=subprocess.run([sys.executable,os.path.join(ROOT,'tools','build.py')],capture_output=True,text=True)
check('build',r.returncode==0,r.stdout.strip() or r.stderr.strip())
html=open(os.path.join(ROOT,'index.html')).read()
game=html[html.index('<script>',html.index('iOS Safari')+10)+8:];game=game[:game.index('</script>')]
HOOK="mode='boot';applyScreen();"
assert HOOK in game

# ---------- 2. Node ----------
STUB=r"""
const ctxStub=new Proxy({},{get:(t,k)=>k in t?t[k]:(k==='measureText'?(()=>({width:80})):()=>{}),set:(t,k,v)=>{t[k]=v;return true}});
const el=()=>({getContext:()=>ctxStub,width:160,height:288,style:{setProperty(){}},addEventListener(){},classList:{add(){},remove(){},toggle(){}},getBoundingClientRect:()=>({left:0,top:0,width:1,height:1}),clientWidth:100,clientHeight:100,closest:()=>null,appendChild(){},toDataURL:()=>'',toBlob(){}});
global.document={getElementById:el,createElement:el,addEventListener(){},querySelector:el,documentElement:el(),body:el(),fonts:{load:()=>Promise.resolve()}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.matchMedia=()=>({matches:false});
const store={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v}};
global.requestAnimationFrame=()=>{};global.performance={now:()=>0};
"""
NODE_TESTS=r"""
const out={};
try{
  // carreira: 3 temporadas com escolhas variadas
  save.me.name='TESTE';
  beginCreate(0);save.me.name='TESTE';save.attr={vel:45,for:45,pre:45,top:45};startPts=0;finishCreate();
  if(car.needOffer){car.needOffer=false;offerContract();signContract(1)}
  let weeks=0,played=0,errors=[];const circs=[],bpts=[];
  const c0=car.circ,firstCity=weekOpts()[0].city,teamsN=teamList().length,pool=natPool().length;
  for(let s=0;s<3;s++){
    for(let w=0;w<20;w++){
      const o=weekOpts();car.pick=o.length>1&&Math.random()<.4?1:0;if(!eligible())car.pick=0;
      const W=weekInfo();
      if(car.inj===0&&eligible()&&car.money>=W.cost&&car.cond>45){enterTour();played++;let g=0;while(car.tour&&car.tour.alive&&g++<10)simCareerMatch();nextWeek('played')}
      else if(car.inj>0)nextWeek('inj');
      else if(w%3===0&&car.money>=400){car.money-=400;gain(car.focus,1.3);nextWeek('train')}
      else nextWeek('rest');
      weeks++;
      if(car.needOffer){car.needOffer=false;offerContract();signContract(0)}
      if(!(car.partner>=0)||car.free.includes(car.partner)||car.teams.some(t=>t.includes(car.partner)))errors.push('parceiro invalido semana '+weeks);
      if(!isFinite(car.money))errors.push('dinheiro invalido');
      for(const k in save.attr)if(save.attr[k]<40||save.attr[k]>99)errors.push('atributo fora da escala '+k);
      if(mode==='cseason')break;
    }
    circs.push(car.circ);bpts.push(car.bptFinal||0);
    newSeason();
  }
  out.circuit={c0,firstCity,teamsN,pool,circs,bpts,bptLen:bptList().length};
  // chance de ir para a gira
  const gira={};for(const pos of[1,3,5,8]){let n=0;for(let i=0;i<400;i++){car.circ='BR';car.trophies=[];car.bpt={};const L=bptList().filter(t=>t.k!==-1);L.forEach((t,j)=>car.bpt[t.k]=1000-j*10);car.bpt[-1]=L.length>=pos?1000-(pos-1)*10+5:0;decideCircuit();if(car.nextCirc==='EU')n++}gira[pos]=n/400}
  out.gira=gira;
  // duração das partidas
  const len={};startMatch('friendly',0,1.5);
  setTo=6;games=[5,5];pts=[3,0];point(0,'WINNER!');len.s65=games.join('-')+' '+sub;
  pts=[3,0];point(0,'WINNER!');len.s75=games.join('-')+' '+sub;
  resetRules();matchTo=2;games=[1,0];pts=[3,0];point(0,'WINNER!');len.m2=games.join('-')+' '+sub;resetRules();
  out.len=len;
  // tie-break em 6-6
  const tbr={};startMatch('friendly',0,1.5);setTo=6;games=[6,5];serveTeam=0;pts=[3,0];point(1,'WINNER!');pts=[0,3];point(1,'WINNER!');
  tbr.start=tb+' '+games.join('-')+' '+ptsLabels().join('-');
  for(let i=0;i<6;i++)point(0,'WINNER!');for(let i=0;i<5;i++)point(1,'WINNER!');tbr.mid=tb+' '+ptsLabels().join('-');
  point(0,'WINNER!');tbr.end=tb+' '+games.join('-')+' '+sub;
  // pontos decisivos
  resetRules();setTo=6;tb=false;st='serve';games=[2,2];serveTeam=1;pts=[3,1];updatePressure();tbr.bp=pressure;
  games=[5,3];serveTeam=0;pts=[3,1];updatePressure();tbr.mp=pressure;pts=[1,1];updatePressure();tbr.none=pressure;
  resetRules();out.tb=tbr;
  // treino jogável
  const dr={};car.money=5000;car.inj=0;startCareerDrill(1);dr.kind=kind;dr.money=car.money;
  for(let i=0;i<8;i++){drillOutcome(0,'WINNER!');if(after){const f=after;after=null;f()}}
  dr.mode=mode;dr.res=drillResult&&drillResult.hits+'/'+drillResult.max;out.drill=dr;kind='car';mode='career';
  out.career={weeks,played,rank:myRank(),age:car.age,attr:save.attr,money:car.money,news:car.news.length,errors};
  // aposentadoria forçada
  car.age=FORCE_RETIRE;car.week=SEASON_W;mode='cseason';retire();out.retire={mode,retired:car.retired,hof:(save.hof||[]).length};
  leaveSlot();
  // lições: a bola de cada lição chega do jeito certo
  const L={};
  for(const [li,need] of [[0,'r1'],[3,'high'],[6,'behind'],[7,'r2only'],[8,'chase']]){
    let st_={r1:0,r2:0,high:0,behind:0,chase:0};
    for(let rep=0;rep<10;rep++){startTrain(li);for(let i=0;i<500;i++){stepGame();
      if(st==='play'&&canHit(P[0])){const r=reachInfo(P[0],1);if(r===1){st_.r1++;if(b.z>16)st_.high++;if(depthOf(P[0])>2&&toMyWall(P[0])&&b.bounces>0)st_.behind++}if(r===2)st_.r2++}
      if(st==='chase')st_.chase++}}
    L[li]={need,ok:need==='r2only'?st_.r2>0&&st_.r1===0:st_[need]>0,st_};
  }
  out.lessons=L;
  // golpe no tempo, mira separada da corrida e leitura do rival
  const tm={};
  const swing=(rel,right)=>{startMatch('friendly',0,1.5);const h=P[0];st='play';toss=null;h.x=50;h.y=165;h.vx=h.vy=0;P[1].x=5;P[1].y=195;b.lastTeam=1;b.bounces=0;b.serving=false;b.mustBounce=false;b.x=55;b.y=20;b.z=8;lastHitter=P[2];launch(55,146,60,.2,0);
    let got=null,x0=h.x;const od=doHit;doHit=function(p,...r){od(p,...r);if(p===h&&!got)got={q:lastShot.q,vx:b.vx,x:h.x}};
    for(let i=0;i<150&&!got;i++){frame++;pad1.prev={...pad1.cur};const armed=h.charging||i<20;let a=i>=20?1:0;if(h.charging&&h.eta&&h.eta.t-REL_T<=rel)a=0;if(!h.charging&&i>22)a=0;pad1.cur={left:0,right:right&&h.eta&&h.charging?1:0,up:0,down:0,a,b:0};stepGame()}
    doHit=od;return got};
  const avg=(r)=>{let s=0,n=0;for(let i=0;i<30;i++){const g=swing(r);if(g){s+=g.q;n++}}return n?+(s/n).toFixed(2):null};
  tm.good=avg(0);tm.early=avg(9);tm.late=avg(-30);
  /* mira: seta que já vinha apertada, toque tardio e troca de lado */
  const aimT=(run,late,lft)=>{startMatch('friendly',0,1.5);const h=P[0];st='play';toss=null;h.x=run?12:50;h.y=165;h.vx=h.vy=0;P[1].hidden=true;b.lastTeam=1;b.bounces=0;b.serving=false;b.mustBounce=false;b.x=run?50:57;b.y=20;b.z=8;lastHitter=P[2];launch(b.x,146,60,.2,0);
    let got=null,rel=-1;const od=doHit;doHit=function(p,t,tx,...r){if(p===h&&got===null)got=tx;od(p,t,tx,...r)};
    for(let i=0;i<170&&got===null;i++){frame++;pad1.prev={...pad1.cur};const C={left:0,right:0,up:0,down:0,a:0,b:0},e=h.charging&&h.eta?h.eta.t:99;
      if(i>=20&&rel<0){C.a=1;if(e-REL_T<=1){C.a=0;rel=i}}
      if(run&&!lft&&i>4)C.right=1;if(late&&e<=8)C.right=1;if(lft&&rel<0&&i>4)C[e<12?'left':'right']=1;if(lft&&rel>=0)C.right=1;pad1.cur=C;stepGame()}
    doHit=od;P[1].hidden=false;return got===null?null:Math.round(got)};
  tm.miraCorrendo=aimT(1);tm.miraTardia=aimT(0,1);tm.miraTroca=aimT(1,0,1);
  const R1=swing(0,true);tm.aimVx=R1&&+R1.vx.toFixed(2);tm.moved=R1&&+Math.abs(R1.x-50).toFixed(1);
  save.opts.assist=true;tm.assist=avg(0);save.opts.assist=false;
  startMatch('friendly',0,2);for(let i=0;i<12;i++)habAdd(85,'drive');tm.tip=habTip();out.timing=tm;
  // versao 38: janela do anel, aprendizado do atraso, resumo e qualidade automatica
  const v8={};save.tc=null;startMatch('friendly',0,1.5);const hh=P[0];
  v8.win=[0,1,2,undefined].map(r=>{save.opts.ring=r;return timeWin(hh)});
  for(let i=0;i<60;i++)timeNote(hh,-3+(i%3-1));v8.comp=+timeComp().toFixed(2);v8.fix=[timeFix(hh,-3),timeFix(hh,0),timeFix(hh,3),+timeFix(hh,-8).toFixed(1)];
  for(let i=0;i<80;i++)timeNote(hh,-7);v8.max=timeComp();v8.rival=timeFix(P[2],-3);
  save.opts.assist=true;v8.assist=timeComp();save.opts.assist=false;
  /* jogador que solta sempre atrasado: a qualidade sobe depois de aprender */
  save.opts.ring=0;save.tc=null;const q0=avg(-4);save.tc={n:50,m:-3};v8.q=[q0,avg(-4)];save.tc={n:0,m:0};delete save.opts.ring;
  startMatch('friendly',0,1.5);mstReset();const sm=(w,why,who,t,str)=>{st='play';lastHitter=who;lastShot={type:t,q:.6};P[0].stress=str;point(w,why);games=[0,0];pts=[0,0]};
  sm(1,'FORA!',P[0],'drive',.6);sm(1,'NA REDE',P[0],'drive',.1);sm(1,'DUPLA FALTA',P[0],'serve',0);sm(0,'WINNER!',P[0],'bandeja',0);prevHit={p:P[0],t:'bandeja'};sm(0,'FORA!',P[2],'lob',0);sm(0,'WINNER!',P[0],'drive',0);
  v8.sum=[mst.fo,mst.nf,JSON.stringify(mst.gain)];
  mode='game';paused=false;document.hidden=false;save.opts.qual=0;perfReset();const lv=[],run=(ms,busy,sec)=>{for(let i=0;i<sec*1000/ms;i++)perfTick(ms,busy);lv.push(perfLv)};
  run(16.7,4,10);run(26,16,5);run(26,16,40);run(16.7,4,12);run(33.3,4,20);let flips=0,pl=perfLv;for(let i=0;i<60*300;i++){perfTick(perfLv<2?24:16.7,perfLv<2?15:5);if(perfLv!==pl){flips++;pl=perfLv}}
  v8.perf=lv;v8.flips=flips;save.opts.qual=2;perfReset();v8.leve=perfLv;save.opts.qual=1;perfReset();run(40,30,20);v8.alta=perfLv;save.opts.qual=0;perfReset();
  v8.opts=OPT_ORD.slice().sort((a,b)=>a-b).join();out.v38=v8;
  // golpes conquistados e habilidades
  const kk={};enterDemo();const s0=clone(save.slots);
  beginCreate(0);save.me.name='TESTE';startPts=0;finishCreate();
  kk.novo=SKL.filter(q=>car.skl[q.k].l===0).map(q=>q.k).join();
  startMatch('friendly',0,1);const h0=P[0];h0.ctype='a';pad1.cur={left:0,right:0,up:1,down:0,a:0,b:0};h0.ctrl=pad1;kk.amistoso=humanType(h0,20,false);
  kind='car';kk.semVibora=humanType(h0,20,false);
  save.attr.top=60;car.skl.bandeja.l=2;car.money=9999;kk.aprende=learn(SKM.vibora);kk.comVibora=humanType(h0,20,false);kk.custo=9999-car.money;
  kk.nivel=(()=>{for(let i=0;i<40;i++)skillAdd('vibora',1);return car.skl.vibora.l})();
  kk.pend=pendPerks();kk.escolhe=choosePerk('escada');kk.repete=choosePerk('seda');kk.ativa=perk('escada');kind='friendly';kk.foraAmistoso=perk('escada');
  delete car.skl;delete car.perks;skillsEnsure();kk.antiga=SKL.every(q=>car.skl[q.k].l===1);
  kk.ids=new Set(Object.keys(PK)).size;leaveSlot();save.slots=s0;store();out.skills=kk;
  // itens: ganhar, repetir, vestir, grantItem, carreira antiga
  const it={};{const s0=clone(save.slots),rnd0=Math.random;enterDemo();beginCreate(0);save.me.name='TESTE';startPts=0;finishCreate();
    it.cat=ITEMS.length;it.ids=new Set(ITEMS.map(i=>i.id)).size;it.kitSlots=Object.keys(KITS).every(k=>new Set(kitOf(k).map(i=>i.s)).size===kitOf(k).length);
    it.cidades=NATC.every(e=>CITYITEM[e[0]]&&(!e[2]||CITYITEM[e[2]]));it.nomes=ITEMS.every(i=>/^[A-Z0-9 ]+$/.test(i.n)&&wrap(i.n,17).length<=2&&wrap(itemWhere(i),17).length<=3);
    it.traco=ITEMS.every(i=>!i.b||i.s==='rk'&&Object.values(i.b).reduce((a,c)=>a+c,0)===0);
    const jogar=(final,sim)=>{enterTour();const t=car.tour;let g=0;while(car.tour.alive&&g++<9){const fin=t.cur.length===2;car.cond=100;tourMatchDone(fin?final:true,fin?sim:true)}return t};
    car.week=2;const pz=prizeFor(weekInfo().code,weekInfo().city);it.previsto=!!pz.id&&pz.city==='erechim';
    const t1=jogar(true,false);it.ganhou=t1.pz.id===pz.id&&owns(pz.id)&&owns('erechim')&&car.items.q.length===2;
    car.items.q=[];car.tour=null;ITEMS.forEach(i=>{if(i.o.k)car.items.own[i.id]=2});const k0=car.items.tk;jogar(true,false);it.ficha=car.items.tk-k0===DUPV[1]&&car.items.q.length===1&&car.items.q[0].d===DUPV[1];
    car.items.own={};car.items.q=[];car.tour=null;jogar(true,true);it.simulado=!owns('erechim')&&car.items.q.length===1;
    car.items.own={};car.items.q=[];car.tour=null;Math.random=()=>.9;const k1=car.items.tk;jogar(false,false);it.vice=car.items.tk-k1===1;Math.random=rnd0;
    car.tour=null;car.items.q=[];it.gi=[grantItem('cap1'),grantItem('cap1'),grantItem('nada'),car.items.q.length,owns('cap1')].join();
    it.naoTem=equip('ma1');car.items.own.chefe3=1;car.items.own.ms2=1;equip('cap1');equip('chefe3');equip('ms2');
    startMatch('friendly',3,1);it.veste=P[0].pat===13&&P[0].gear.rk.fx==='#ff8a2e'&&P[0].shirt===ITM.cap1.a.c&&P[1].shirt===P[0].shirt&&P[1].shorts===ITM.ms2.a.c&&!P[1].gear.rk;
    save.me.duo=0;startMatch('friendly',3,1);it.duo=P[1].gear===null&&P[1].shirt===SHIRTS[save.me.shirt]&&P[0].pat===13;delete save.me.duo;
    const f0=attrBonus('for');unequip('rk');it.bonus=f0-attrBonus('for');it.rk=JSON.stringify(car.rk)+car.rkEq;
    let perto=0;for(const id of ITEMS.filter(i=>i.s==='top').map(i=>i.id)){car.items.own[id]=1;equip(id);for(let k=0;k<30;k++){const q=pairObj(k);if(k>24)q.boss=k-24;startMatch('friendly',q,1);if(cdist(P[0].shirt,P[2].shirt)<TEAMGAP-20)perto++}}it.contraste=perto;
    car.items.tk=99;const L=shopList(),q0=L[0].id;it.vitrine=L.length>0&&shopBuy(q0)&&owns(q0)&&!shopBuy(q0)&&car.items.tk===99-SHOPV[ITM[q0].r];
    // carreira antiga: sem car.items e com item inexistente no visual
    leaveSlot();const sl=save.slots[0];delete sl.car.items;sl.prof.me.eq={top:'naoexiste'};sl.car.trophies=[{c:'CH',city:'QUARAI',s:1}];enterSlot(0);startMatch('friendly',3,1);it.antiga=!!car.items&&car.items.tk===1&&P[0].gear===null;
    leaveSlot();it.semCar=grantItem('cap2');save.slots=s0;store();enterDemo()}
  out.itens=it;
  // versao 39: capitulos, chefes e rival em varias temporadas
  const v9={err:[]};enterDemo();const s9=clone(save.slots);
  const strip=()=>{const n=Math.min(car.sp[0],car.rv.k);const ps=car.teams.slice(n).flat();car.teams.length=n;car.players.length=Math.min(...ps);delete car.sp;delete car.rv;delete car.chap;for(const k in car.h2h)if(+k>=n)delete car.h2h[k];if(car.bpt)for(const k in car.bpt)if(+k>=n)delete car.bpt[k];car.tour=null};
  const flush=()=>{chPrev='';let g=0;while(g++<8){mode='career';chapTick();if(mode==='career')break;if(mode==='ccapout')car.chap.out=null;else if(mode==='ccapin')car.chap.intro=0;else if(mode==='crivend')car.rv.end=2}if(g>7)v9.err.push('tela presa')};
  const season=edge=>{for(let w=0;w<20;w++){flush();defaultPick();const W_=weekInfo();
      if(car.inj===0&&eligible()&&car.money>=W_.cost&&car.cond>45){enterTour();const cu=car.tour.cur.filter(k=>k!==-2);if(new Set(cu).size!==cu.length||!cu.includes(-1))v9.err.push('chave invalida');let g=0;
        while(car.tour.alive&&g++<9){const k=tourOpp(),win=k===-2||Math.random()<1/(1+Math.exp(-(teamSk(-1)+edge-teamSk(k))*1.6));games=win?[2,1]:[1,2];gainSpread(win?.75:.45);tourMatchDone(win,true)}
        if(car.tour.alive)v9.err.push('torneio preso');if(intvKind(car.tour)==='rvw'){startInterview();if(intv){answerInterview(1);intv=null}}nextWeek('played')}
      else nextWeek(car.inj>0?'inj':w%2&&car.money>400?'train':'rest');
      if(!isFinite(car.money)||!PL_(car.partner)||car.sp.concat(car.rv.k).some(k=>car.free.includes(car.teams[k][0])))v9.err.push('estado invalido');
      if(mode==='cseason')break}
    flush();newSeason();flush()};
  const novo=()=>{beginCreate(0);save.me.name='TESTE';startPts=0;finishCreate();car.needOffer=false;return car.chap.n+' '+car.chap.intro};
  const gifts=[];let chs=[];const ends=[];
  for(let r=0;r<4;r++){v9.novo=novo();const seen=[];for(let q=0;q<16&&car.chap.n<6;q++){const a=car.chap.n;season(.7);if(car.chap.n<a)v9.err.push('capitulo voltou');seen.push(car.chap.n)}chs.push(seen.join(''));ends.push(car.chap.n);
    v9.rv=[car.rv.w,car.rv.l,car.rv.end];if(car.chap.n>5)season(.7)}
  v9.chs=chs;v9.max=Math.max(...ends);v9.min=Math.min(...ends);
  novo();for(let q=0;q<16&&car.chap.n<6;q++)season(2.5);v9.forte=car.chap.n;v9.fim=car.rv.end;
  /* sem ganhar nada, a carreira segue e o capitulo espera */
  novo();for(let q=0;q<4;q++)season(-3);v9.fraco=car.chap.n;
  /* carreiras antigas salvas sem os campos novos */
  const old=(fn)=>{novo();car.chap.intro=0;season(0);strip();fn();const m0=car.money,j=clone(save.slots[0]);leaveSlot();save.slots[0]=j;enterSlot(0);kind='car';const n=car.chap.n,m1=car.money;flush();chapCheck();const o=[n,car.chap.n,m1-m0,car.money-m0,car.teams.length,!!car.rv];for(let q=0;q<2;q++)season(.3);return o};
  const T=(c,n)=>Array.from({length:n},()=>({c,city:'X',s:1}));
  v9.old=[old(()=>{car.trophies=[];car.circ='BR';car.bptFinal=0;car.bpt={}}),old(()=>{car.trophies=T('CH',2);car.circ='BR';car.bptFinal=20;car.bpt={}}),old(()=>{car.trophies=T('MS',2);car.circ='BR';car.bptFinal=3}),old(()=>{car.trophies=[];delete car.circ;delete car.bpt;delete car.age;delete car.pmor}),old(()=>{car.trophies=T('GO',2);car.circ='EU';car.myPts=30000}),old(()=>{car.trophies=T('MA',2);car.circ='EU';car.myPts=99999;PL_(car.partner).pts=90000})];
  /* chefes: estilos diferentes em quadra e ponto fraco que pesa */
  const mix={};for(let n=1;n<=5;n++){novo();car.chap.n=n;car.chap.g={};car.tour=null;kind='car';startMatch('car',pairObj(car.sp[n-1]),BOSS[n].sk);const o=pairObj(car.sp[n-1]);const c={},use=P[2].style;
    let k=0;for(let i=0;i<1500;i++){const p=P[2],o1=P[0],o2=P[1];st='play';p.x=30;p.y=i%2?NET-22:NET-65;p.dive=0;p.vx=p.vy=0;p.stam=1;o1.y=NET+(i%3?70:25);o2.y=NET+(i%3?70:25);b.x=33;b.y=p.y+3;b.z=[6,18,21][i%3];b.vx=0;b.vy=-1;b.bounces=1;b.serving=false;b.offWall=false;b.lastTeam=0;lastHitter=P[0];lastShot={team:0,type:'drive',q:.6};aiHit(p);c[lastShot.type]=(c[lastShot.type]||0)+1}
    mix[n]={boss:o.boss,use,over:(c.smash||0)+(c.rulo||0),vib:c.vibora||0,lob:c.lob||0}}
  v9.mix=mix;v9.rest=Object.keys(STY).every(k=>STY[k].ue===styUe[k])&&STY.b1.pow===-.16;
  novo();car.chap.intro=0;enterTour();v9.semi=(()=>{const t=car.tour,B=t.cur.length/4,me=t.cur.indexOf(-1),k=t.cur.indexOf(car.sp[0]);return t.boss===car.sp[0]&&(Math.floor(me/B)^1)===Math.floor(k/B)})();
  leaveSlot();save.slots=s9;store();out.v39=v9;
  // ralis da demonstração
  enterDemo();let hits=0,points=0;const oh=doHit,op=point;
  for(let i=0;i<30000;i++){const lt=b.lastTeam,bn=st;stepGame();if(st==='point'&&bn==='play')points++}
  out.demo={points};
}catch(e){out.fatal=String(e&&e.stack||e)}
console.log('@@'+JSON.stringify(out));
process.exit(0);
"""
with tempfile.TemporaryDirectory() as td:
    g=game.replace(HOOK,'enterDemo();');i=g.rindex('})();')
    js=STUB+g[:i]+NODE_TESTS+g[i:]
    f=os.path.join(td,'t.js');open(f,'w').write(js)
    r=subprocess.run(['node',f],capture_output=True,text=True,timeout=300)
    line=[l for l in r.stdout.splitlines() if l.startswith('@@')]
    if not line:check('node: executou',False,(r.stderr or r.stdout)[-400:])
    else:
        o=json.loads(line[0][2:])
        if 'fatal' in o:check('node: sem erro fatal',False,o['fatal'][:300])
        else:
            c=o['career'];check('carreira: 3 temporadas',not c['errors'] and c['weeks']>=55,f"{c['weeks']} semanas, {c['played']} torneios, rank #{c['rank']}, idade {c['age']}, attr {c['attr']}"+('; '+'; '.join(c['errors'][:3]) if c['errors'] else ''))
            ci=o['circuit'];check('circuito: começa no BPT',ci['c0']=='BR' and ci['firstCity']=='JOINVILLE' and ci['pool']>=24 and ci['bptLen']>=25,json.dumps(ci))
            g=o['gira'];check('gira: chance por posição no BPT',g['8']==0 and 0.08<g['5']<0.24 and 0.25<g['3']<0.47 and 0.5<g['1']<0.72,json.dumps(g))
            L=o['len'];check('duração: set de 6 e melhor de 3 games',L['s65'].startswith('6-5') and 'SET' not in L['s65'] and L['s75'].startswith('7-5') and 'SET' in L['s75'] and L['m2'].startswith('2-0') and 'SET' in L['m2'],json.dumps(L))
            t_=o['tb'];check('tie-break em 6-6',t_['start'].startswith('true 6-6 0-0') and t_['mid']=='true 6-5' and t_['end'].startswith('false 7-6') and 'SET' in t_['end'],json.dumps(t_))
            check('pontos decisivos',t_['bp']=='BREAK POINT' and t_['mp']=='MATCH POINT' and t_['none'] is None,json.dumps(t_))
            d_=o['drill'];check('treino jogavel na carreira',d_['kind']=='train' and d_['mode']=='cdrill' and d_['res'] is not None,json.dumps(d_))
            check('carreira: aposentadoria',o['retire']['retired'] and o['retire']['mode']=='cretire',str(o['retire']))
            for li,v in o['lessons'].items():check(f'escola: lição {int(li)+1}',v['ok'],json.dumps(v['st_']))
            t2=o['timing'];check('golpe no tempo: limpo > cedo/tarde',t2['good']>.8 and t2['early']<t2['good']-.15 and t2['late']<t2['good']-.2 and .5<t2['assist']<t2['good'],json.dumps(t2))
            check('mira nao arrasta o jogador',t2['aimVx']>.25 and t2['moved']<4,json.dumps(t2));check('mira: correndo, tarde e trocando de lado',(t2['miraCorrendo'] or 0)>75 and (t2['miraTardia'] or 0)>65 and 0<=(t2['miraTroca'] if t2['miraTroca'] is not None else 99)<38,json.dumps(t2));check('rival le quem repete',t2['tip']=='ESPERAM NA DIREITA',str(t2['tip']))
            v=o['v38'];check('anel: curto < normal (atual) < longo',v['win'][0]<v['win'][1]==3.6==v['win'][3]<v['win'][2],str(v['win']))
            check('atraso do toque: aprende, limita a 3 e melhora o golpe',-3<=v['comp']<-2.5 and abs(v['fix'][0])<.1 and v['fix'][1]==0 and v['fix'][2]==3 and v['max']==-3 and v['rival']==-3 and v['assist']==0 and v['q'][1]>v['q'][0]+.02,json.dumps(v))
            check('resumo da partida',v['sum']==[1,2,'{"bandeja":2,"drive":1}'],str(v['sum']))
            check('qualidade automatica: desce, volta e nao pisca',v['perf'][0]==0 and v['perf'][1]>=1 and v['perf'][2]==3 and v['perf'][3]<3 and v['flips']<=14 and v['leve']==3 and v['alta']==0,str([v['perf'],v['flips'],v['leve'],v['alta']]))
            check('opcoes: 15 itens sem repetir',v['opts']==','.join(str(i) for i in range(16) if i!=6),v['opts'])
            k=o['skills'];check('golpes conquistados e habilidades',k['novo']=='contra,chiquita,bajada,vibora,rulo' and k['amistoso']=='vibora' and k['semVibora']=='smash' and k['aprende'] and k['comVibora']=='vibora' and k['custo']==2000 and k['nivel']==3 and k['pend']==1 and k['escolhe'] and not k['repete'] and k['ativa'] and not k['foraAmistoso'] and k['antiga'] and k['ids']==24,json.dumps(k))
            q=o['itens'];T=lambda *k:all(q[x] is True for x in k)
            check('itens: catalogo coerente',q['cat']==q['ids'] and q['cat']>=60 and T('kitSlots','cidades','nomes','traco'),json.dumps(q))
            check('itens: campeao ganha o premio previsto e o da cidade',T('previsto','ganhou','simulado','vice'))
            check('itens: repetido vira ficha e vitrine troca',T('ficha','vitrine'))
            check('itens: equipar aparece na partida',T('veste','duo') and q['naoTem'] is False and q['bonus']==3 and q['rk']=='[0]0')
            check('itens: grantItem vale uma vez',q['gi']=='true,false,false,1,true' and q['semCar'] is False,q['gi'])
            check('itens: carreira antiga abre',T('antiga'));check('itens: times com cores distintas',q['contraste']==0,str(q['contraste']))
            n=o['v39'];check('capitulos: varias temporadas avancam sem travar',not n['err'] and n['novo']=='1 1' and n['forte']==6 and n['fim']==2 and n['min']>=3 and n['fraco']==1,json.dumps({k:n[k] for k in['err','chs','rv','forte','fraco']}))
            ol=n['old'];check('carreira antiga entra no capitulo certo, sem premio retroativo',[x[0] for x in ol]==[1,2,3,3,4,5] and all(x[0]==x[1] and x[2]==0 and x[3]==0 and x[5] and x[4]==85 for x in ol),str(ol))
            m=n['mix'];check('chefes jogam diferente',all(m[str(i)]['boss']==i and m[str(i)]['use']=='b%d'%i for i in range(1,6)) and m['3']['over']>2.5*m['1']['over'] and m['2']['lob']>1.5*m['3']['lob'] and m['4']['vib']>2*m['3']['vib'] and n['rest'],json.dumps(m))
            check('chefe no lugar marcado da chave',n['semi'],str(n['semi']))
            check('demonstração: pontos acontecem',o['demo']['points']>20,f"{o['demo']['points']} pontos em 30000 quadros")

# ---------- 3. navegador ----------
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    check('navegador',False,'playwright não instalado');sys.exit(1)
EXPOSE="enterDemo();applyScreen();window.__T={award:(a,w)=>award(a,w),reveal:()=>revealNext(true),get mode(){return mode},setMode:m=>{mode=m;cur=0},P,b,pad1,save,set st(v){st=v},get st(){return st},startMatch,beginCreate,finishCreate,get car(){return car},enterTour,offerContract,startTrain,applyBtn,shareCard,get sharing(){return sharing},set paused(v){paused=v},applyScreen,packSave,unpackSave,startChallenge,buildCrowd,setCourt:i=>{save.opts.court=i;buildCrowd()},COURTS,startFly,get fly(){return fly},set rkBpt(v){rkBpt=v},set calMap(v){calMap=v},startInterview,answerInterview,openChap,chapTick,vs:k=>{vsOpp=k},cityScene,NATC,EUC,get games(){return games},set games(v){games=v},point:(w,y)=>point(w,y),get msg(){return msg}};"
td=tempfile.mkdtemp()
try:
    for n in ['manifest.webmanifest','sw.js']:shutil.copy(os.path.join(ROOT,n),td)
    shutil.copytree(os.path.join(ROOT,'icons'),os.path.join(td,'icons'))
    open(os.path.join(td,'index.html'),'w').write(html.replace(HOOK,EXPOSE))
    handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=td)
    handler.log_message=lambda *a:None
    httpd=socketserver.TCPServer(('127.0.0.1',0),handler);port=httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        br=p.chromium.launch()
        pg=br.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:200].replace(chr(10),' ')))
        pg.goto(f'http://127.0.0.1:{port}/');pg.wait_for_timeout(700)
        pg.evaluate("__T.save.me.name='TESTE';__T.startMatch('friendly',2,1.5)")
        def dpad_ok(label):
            r=pg.evaluate("(()=>{const r=document.getElementById('dpad').getBoundingClientRect();return[r.left,r.top,r.width,r.height]})()")
            x,y,w,h=r;bad=[]
            if w<20 or h<20:return check(label,False,'direcional invisível');
            for name,(fx,fy),(ex,ey) in [('baixo',(.5,.85),(0,1)),('cima',(.5,.15),(0,-1)),('esq',(.15,.5),(-1,0)),('dir',(.85,.5),(1,0))]:
                pg.evaluate("__T.st='play';__T.b.lastTeam=0;Object.assign(__T.P[0],{x:50,y:150,vx:0,vy:0})")
                pg.mouse.move(x+w*fx,y+h*fy);pg.mouse.down();pg.wait_for_timeout(250)
                dx,dy=pg.evaluate("[__T.P[0].x-50,__T.P[0].y-150]");pg.mouse.up();pg.wait_for_timeout(60)
                if (ex and dx*ex<4) or (ey and dy*ey<4) or (ex==0 and abs(dx)>3) or (ey==0 and abs(dy)>3):bad.append(f'{name}: dx={dx:.0f} dy={dy:.0f}')
            check(label,not bad,'; '.join(bad))
        def joy_ok(label):
            W,H=pg.evaluate("[innerWidth,innerHeight]");x0,y0=W*.22,H*.8;bad=[]
            for name,(ex,ey) in [('baixo',(0,1)),('cima',(0,-1)),('esq',(-1,0)),('dir',(1,0))]:
                pg.evaluate("__T.st='play';__T.b.lastTeam=0;Object.assign(__T.P[0],{x:50,y:150,vx:0,vy:0})")
                pg.mouse.move(x0,y0);pg.mouse.down();pg.mouse.move(x0+ex*45,y0+ey*45,steps=4);pg.wait_for_timeout(250)
                dx,dy=pg.evaluate("[__T.P[0].x-50,__T.P[0].y-150]");pg.mouse.up();pg.wait_for_timeout(60)
                if (ex and dx*ex<4) or (ey and dy*ey<4) or (ex==0 and abs(dx)>3) or (ey==0 and abs(dy)>3):bad.append(f'{name}: dx={dx:.0f} dy={dy:.0f}')
            check(label,not bad,'; '.join(bad))
        for full in [False,True]:
            pg.evaluate(f"__T.save.opts.full={'true' if full else 'false'};__T.applyScreen()")
            for vp in [(390,844),(844,390)]:
                pg.set_viewport_size({'width':vp[0],'height':vp[1]});pg.wait_for_timeout(250)
                for bsz in range(4):
                    pg.evaluate(f"__T.save.opts.btn={bsz};__T.applyBtn()");pg.wait_for_timeout(80)
                    dpad_ok(f"direcional {'cheia' if full else 'gba'} {'retrato' if vp[0]<vp[1] else 'paisagem'} tamanho {['P','M','G','GG'][bsz]}")
        pg.set_viewport_size({'width':390,'height':844});pg.evaluate("__T.save.opts.full=false;__T.applyScreen();__T.save.opts.btn=1;__T.applyBtn()");pg.wait_for_timeout(200)
        for bid,key in [('bA','a'),('bB','b')]:
            r=pg.evaluate(f"(()=>{{const r=document.getElementById('{bid}').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}})()")
            pg.mouse.move(*r);pg.mouse.down();pg.wait_for_timeout(120);v=pg.evaluate(f"__T.pad1.cur.{key}");pg.mouse.up();pg.wait_for_timeout(60)
            check(f'botão {key.upper()} responde',v==1)
        # todas as telas
        pg.evaluate("__T.beginCreate(1);__T.save.me.name='TESTE';__T.finishCreate();__T.car.needOffer=false")
        modes=['setup','title','chal','backup','school','friendly','twop','create','name','options','cmenu','cslots','cattr','career','crank','cpartner','cteam','cevo','cmore','cnews','ctroph','cstats','ccal','ctw','cdeco','cgar','ctrain','cseason','cward','cpz']
        bad=[]
        for m in modes:
            n0=len(errs);pg.evaluate(f"__T.setMode('{m}')");pg.wait_for_timeout(120)
            if len(errs)>n0:bad.append(m+': '+errs[-1][:80])
        steps=[('contrato',"__T.offerContract()"),('pre-jogo',"__T.enterTour();__T.setMode('ctour')"),('voo',"__T.startFly()"),('voo chegada',"__T.fly.t=160"),('mapa bpt',"__T.setMode('ccal');__T.calMap=true"),('entrevista',"__T.car.tour.champ=-1;__T.car.tour.injured=false;__T.startInterview()"),('resposta',"__T.answerInterview(0)"),('ranking bpt',"__T.setMode('crank');__T.rkBpt=true"),
               ('faixa do capitulo',"__T.car.chap.intro=0;__T.setMode('career')"),('capitulos',"__T.openChap()"),('abertura',"__T.car.chap.intro=1;__T.setMode('career')"),
               ('confronto chefe',"__T.car.chap.intro=0;__T.vs(__T.car.sp[0]);__T.setMode('cvs')"),('confronto rival',"__T.vs(__T.car.rv.k);__T.setMode('cvs')"),('conclusao',"__T.car.chap.out={n:1,cash:4000,hap:3,xs:1,xc:800};__T.setMode('career')"),('desfecho',"__T.car.chap.out=null;__T.car.rv.city='PARIS';__T.setMode('crivend')"),
               ('cenas das cidades',"[...__T.NATC,...__T.EUC].forEach(e=>{__T.cityScene(e[0],8,100);if(e[2])__T.cityScene(e[2],8,100)})"),('fim de torneio',"__T.setMode('cdone')"),
               ('revelacao',"__T.setMode('career');__T.award('rio','CAMPEAO EM RIO')"),('revelacao aberta',"if(__T.mode!=='cprize')throw 'nao abriu: '+__T.mode"),('equipar o premio',"__T.reveal()"),('volta',"if(__T.mode!=='career'||__T.save.me.eq.top!=='rio')throw 'nao equipou: '+__T.mode"),('aposentadoria',"__T.car.retired=true;__T.setMode('cretire')"),('escola',"__T.startTrain(0)"),('pausa',"__T.paused=true")]
        for nm,code in steps:
            n0=len(errs)
            try:pg.evaluate(code)
            except Exception as e:errs.append(str(e))
            pg.wait_for_timeout(300 if nm=='escola' else 120)
            if len(errs)>n0:bad.append(nm+': '+errs[-1][:100])
        pg.evaluate("__T.paused=false")
        for k in ['title','season','retire']:
            n0=len(errs)
            try:pg.evaluate(f"__T.shareCard('{k}')")
            except Exception as e:errs.append(str(e))
            pg.wait_for_timeout(100)
            if len(errs)>n0:bad.append('cartao '+k+': '+errs[-1][:100])
        ov=pg.evaluate("!!document.querySelector('#shareOv img')")
        # backup: ida e volta do código
        rt=pg.evaluate("(async()=>{const c=await __T.packSave();const d=await __T.unpackSave(c);return [c.slice(0,6),JSON.stringify(d.slots.map(Boolean))===JSON.stringify(__T.save.slots.map(Boolean)),c.length]})()")
        check('backup: exporta e restaura',rt[1] and rt[0] in ('PADV2:','PADV1:'),f'formato {rt[0]} {rt[2]} caracteres')
        # desafios e quadras
        n0=len(errs)
        for k in ['daily','quick']:
            pg.evaluate(f"__T.startChallenge('{k}')");pg.wait_for_timeout(400)
        pg.evaluate("__T.games=[0,0];__T.point(0,'WINNER!');__T.point(0,'WINNER!');__T.point(0,'WINNER!');__T.point(0,'WINNER!')");pg.wait_for_timeout(100)
        for i in range(pg.evaluate('__T.COURTS.length')):
            for cam in [0,1]:
                pg.evaluate(f"__T.save.opts.cam={cam};__T.setCourt({i});__T.setMode('title')");pg.wait_for_timeout(120)
        check('desafios e todas as quadras sem erro',len(errs)==n0,'; '.join(errs[n0:])[:200])
        check('todas as telas sem erro',not bad and not errs,'; '.join(bad)+('; '+errs[0][:120] if errs else ''))
        check('cartão para compartilhar',ov)
        br.close()
    httpd.shutdown()
finally:
    shutil.rmtree(td,ignore_errors=True)

fails=[r for r in results if not r[1]]
print(f"\n{len(results)-len(fails)}/{len(results)} testes passaram")
sys.exit(1 if fails else 0)
