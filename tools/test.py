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
  const R1=swing(0,true);tm.aimVx=R1&&+R1.vx.toFixed(2);tm.moved=R1&&+Math.abs(R1.x-50).toFixed(1);
  save.opts.assist=true;tm.assist=avg(0);save.opts.assist=false;
  startMatch('friendly',0,2);for(let i=0;i<12;i++)habAdd(85,'drive');tm.tip=habTip();out.timing=tm;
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
            check('mira nao arrasta o jogador',t2['aimVx']>.25 and t2['moved']<4,json.dumps(t2));check('rival le quem repete',t2['tip']=='ESPERAM NA DIREITA',str(t2['tip']))
            k=o['skills'];check('golpes conquistados e habilidades',k['novo']=='contra,chiquita,bajada,vibora,rulo' and k['amistoso']=='vibora' and k['semVibora']=='smash' and k['aprende'] and k['comVibora']=='vibora' and k['custo']==2000 and k['nivel']==3 and k['pend']==1 and k['escolhe'] and not k['repete'] and k['ativa'] and not k['foraAmistoso'] and k['antiga'] and k['ids']==24,json.dumps(k))
            q=o['itens'];T=lambda *k:all(q[x] is True for x in k)
            check('itens: catalogo coerente',q['cat']==q['ids'] and q['cat']>=60 and T('kitSlots','cidades','nomes','traco'),json.dumps(q))
            check('itens: campeao ganha o premio previsto e o da cidade',T('previsto','ganhou','simulado','vice'))
            check('itens: repetido vira ficha e vitrine troca',T('ficha','vitrine'))
            check('itens: equipar aparece na partida',T('veste','duo') and q['naoTem'] is False and q['bonus']==3 and q['rk']=='[0]0')
            check('itens: grantItem vale uma vez',q['gi']=='true,false,false,1,true' and q['semCar'] is False,q['gi'])
            check('itens: carreira antiga abre',T('antiga'));check('itens: times com cores distintas',q['contraste']==0,str(q['contraste']))
            check('demonstração: pontos acontecem',o['demo']['points']>20,f"{o['demo']['points']} pontos em 30000 quadros")

# ---------- 3. navegador ----------
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    check('navegador',False,'playwright não instalado');sys.exit(1)
EXPOSE="enterDemo();applyScreen();window.__T={award:(a,w)=>award(a,w),reveal:()=>revealNext(true),get mode(){return mode},setMode:m=>{mode=m;cur=0},P,b,pad1,save,set st(v){st=v},get st(){return st},startMatch,beginCreate,finishCreate,get car(){return car},enterTour,offerContract,startTrain,applyBtn,shareCard,get sharing(){return sharing},set paused(v){paused=v},applyScreen,packSave,unpackSave,startChallenge,buildCrowd,setCourt:i=>{save.opts.court=i;buildCrowd()},COURTS,startFly,get fly(){return fly},set rkBpt(v){rkBpt=v},set calMap(v){calMap=v},startInterview,answerInterview,cityScene,NATC,EUC,get games(){return games},set games(v){games=v},point:(w,y)=>point(w,y),get msg(){return msg}};"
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
