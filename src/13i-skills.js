/* ---------- golpes conquistados e habilidades ----------
   Cada golpe tem nível (0 = não aprendido, 1 a 3) e sobe com o uso em partidas de carreira.
   A cada marco de atributo (60, 75, 90) o atleta escolhe uma entre duas habilidades, para sempre.
   Amistoso, desafios, escola e 2 jogadores: todos os golpes liberados, no nível 2, sem habilidades. */
const SKL=[ /* chave, nome, comando, uso p/ nível 2 e 3, o que muda */
  {k:'drive',n:'DRIVE',cmd:'A',x:[55,170],d:['BOLA DE BASE','MAIS PESADO','CASTIGA A DEFESA']},
  {k:'volley',n:'VOLEIO',cmd:'A NA REDE',x:[60,190],d:['MANTEM A REDE','MAIS FIRME','DEFINE O PONTO']},
  {k:'lob',n:'GLOBO',cmd:'B',x:[80,240],d:['TIRA DA REDE','MAIS FUNDO','CAI COLADO NO VIDRO']},
  {k:'bandeja',n:'BANDEJA',cmd:'B ALTA',x:[35,110],d:['SEGURA A REDE','SAI BAIXA DO VIDRO','MORRE NO VIDRO']},
  {k:'smash',n:'REMATE',cmd:'A ALTA',x:[22,70],d:['REMATE SIMPLES','QUIQUE MAIS ALTO','SAI DA QUADRA']},
  {k:'drop',n:'DEJADA',cmd:'CIMA + A',x:[10,32],d:['BOLA CURTA','MAIS CURTA','MORRE NA REDE']},
  {k:'contra',n:'CONTRAPAREDE',cmd:'BAIXO + B',x:[6,20],d:['DEVOLVE A BOLA','MAIS SEGURA','VIRA DEFESA FORTE'],at:'vel',v:45,c:600},
  {k:'chiquita',n:'CHIQUITA',cmd:'CIMA + B',x:[10,34],d:['BOLA NO PE','MAIS BAIXA','ABRE A REDE'],at:'pre',v:50,p:'lob',c:1000},
  {k:'bajada',n:'BAJADA',cmd:'A SAINDO DO VIDRO',x:[6,20],d:['ATACA DO FUNDO','MAIS RAPIDA','PASSA A DUPLA'],at:'for',v:52,p:'drive',c:1500},
  {k:'vibora',n:'VIBORA',cmd:'CIMA + A ALTA',x:[8,28],d:['SO PASSA A BOLA','CORRE PELO VIDRO','MORRE NO VIDRO'],at:'top',v:55,p:'bandeja',c:2000},
  {k:'rulo',n:'RULO',cmd:'BAIXO + A ALTA',x:[9,30],d:['GIRA PARA A GRADE','MAIS QUIQUE','FOGE PELA PORTA'],at:'top',v:60,p:'smash',c:2500}];
const SKM={};SKL.forEach(s=>SKM[s.k]=s);
const MARKS=[60,75,90],AK=['vel','for','pre','top'];
/* habilidades: atributo → [marco][opção] */
const PERKS={
  vel:[[['muralha','MURALHA','ESTICADO, DEFENDE MUITO MELHOR'],['folego','FOLEGO','CANSA 35% MENOS NOS GOLPES']],
    [['peixe','PEIXINHO VIVO','LEVANTA ANTES E DEVOLVE MELHOR'],['passo','PRIMEIRO PASSO','CORRE 6% MAIS RAPIDO']],
    [['onipres','ONIPRESENTE','ALCANCE 10% MAIOR'],['motor','MOTOR ETERNO','NUNCA FICA SEM PERNA']]],
  for:[[['contrat','CONTRA-ATAQUE','PRESSIONADO, AINDA BATE FORTE'],['pesada','MAO PESADA','DRIVE E VOLEIO MAIS RAPIDOS']],
    [['saida','SAIDA DE QUADRA','REMATE E RULO QUICAM MAIS ALTO'],['curto','GOLPE CURTO','CARREGA A FORCA 35% ANTES']],
    [['canhao','CANHAO','REMATE E BAJADA 10% MAIS RAPIDOS'],['chumbo','BOLA DE CHUMBO','GOLPE LIMPO SUFOCA O RIVAL']]],
  pre:[[['relogio','RELOGIO','ANEL VERDE DURA MAIS'],['fina','MIRA FINA','BOLA CAI MAIS PERTO DO ALVO']],
    [['frio','SANGUE FRIO','PONTO DECISIVO NAO TREME A MAO'],['disfarce','DISFARCE','RIVAL DEMORA A LER SEU GOLPE']],
    [['cirurg','CIRURGIAO','GOLPE LIMPO QUASE NAO DESVIA'],['maestro','MAESTRO','SEU PARCEIRO ERRA MENOS']]],
  top:[[['seda','BANDEJA DE SEDA','BANDEJA E VIBORA NAO SENTEM PRESSAO'],['escada','ESCALADA','PEGA BOLAS MAIS ALTAS']],
    [['vidro','VIDRO MORTO','GOLPES ALTOS MORREM NO VIDRO'],['ceu','GLOBO DE DEFESA','GLOBO NAO FICA CURTO SOB PRESSAO']],
    [['rei','REI DA REDE','VOLEIO E GOLPES ALTOS 8% MAIS RAPIDOS'],['ventania','EFEITO TOTAL','BANDEJA E VIBORA DIFICEIS DE DEFENDER']]]};
const PK={};for(const a of AK)PERKS[a].forEach((r,m)=>r.forEach((p,o)=>PK[p[0]]={a,m,o,n:p[1],d:p[2]}));
const inCar=()=>kind==='car'&&!!car&&!!car.skl&&!twoP&&!demo;
const newSkills=()=>{const o={};for(const s of SKL)o[s.k]={l:s.at?0:1,x:0};return o};
/* carreira antiga: mantém todos os golpes, no nível 1 */
function skillsEnsure(){if(!car)return;if(!car.skl){car.skl={};for(const s of SKL)car.skl[s.k]={l:1,x:0}}for(const s of SKL)if(!car.skl[s.k])car.skl[s.k]={l:1,x:0};if(!car.perks)car.perks={}}
const shotLv=t=>inCar()?(car.skl[t]?car.skl[t].l:1):2;
const shotOk=t=>shotLv(t)>0;
const FALLB={vibora:'smash',rulo:'smash',chiquita:'lob',bajada:'drive',contra:'lob'};
const allowShot=t=>shotOk(t)?t:FALLB[t]||t;
const perk=k=>inCar()&&!!car.perks[k];
/* ---- uso → nível ---- */
let sklUps=[];
function skillAdd(t,v){
  if(!car||!car.skl||!car.skl[t]||!SKM[t])return;const s=car.skl[t],S=SKM[t];if(s.l<1||s.l>2)return;
  s.x+=v;if(s.x>=S.x[s.l-1]){s.x-=S.x[s.l-1];s.l++;if(s.l===3)s.x=0;sklUps.push(t);pushNews(S.n+' CHEGOU AO NIVEL '+s.l);car.msg=S.n+' NIVEL '+s.l+'!';return true}
}
/* conta o golpe na partida; um winner vale mais */
function skillUse(t,q,bad){if(!inCar())return;if(skillAdd(t,bad?.3:.6+.8*q)){const h=P[0];h.lbl=SKM[t].n+' NV'+car.skl[t].l+'!';h.lblT=90;sfx.fanfare()}}
function skillWinner(){if(inCar()&&lastHitter===P[0])skillAdd(lastShot.type,2)}
function skillSim(win){if(!car||!car.skl)return;for(const s of SKL)if(car.skl[s.k].l>0)skillAdd(s.k,s.x[0]*(win?.05:.035))}
/* ---- aprender ---- */
const learnCost=s=>Math.round(s.c*(car.coach?.6:1)/50)*50;
function learnState(s){ /* null = pronto; senão, o que falta */
  if(save.attr[s.at]<s.v)return ATN[s.at]+' '+save.attr[s.at]+'/'+s.v;
  if(s.p&&car.skl[s.p].l<2)return SKM[s.p].n+' NIVEL 2';
  return null}
const canLearn=s=>car.skl[s.k].l===0&&!learnState(s)&&car.money>=learnCost(s);
function learn(s){if(!canLearn(s))return false;car.money-=learnCost(s);car.skl[s.k]={l:1,x:0};pushNews('APRENDEU: '+s.n);car.msg='NOVO GOLPE: '+s.n;store();sfx.fanfare();return true}
/* ---- marcos ---- */
const perkAt=(a,m)=>PERKS[a][m].find(p=>car.perks[p[0]]);
const perkOpen=(a,m)=>save.attr[a]>=MARKS[m]&&!perkAt(a,m);
function pendPerks(){skillsEnsure();let n=0;for(const a of AK)for(let m=0;m<3;m++)if(perkOpen(a,m))n++;return n}
const pendLearn=()=>SKL.filter(canLearn).length;
function choosePerk(k){const p=PK[k];if(!p||!perkOpen(p.a,p.m))return false;car.perks[k]=1;pushNews('HABILIDADE: '+p.n);car.msg='HABILIDADE: '+p.n;store();sfx.fanfare();return true}
/* ---- tela ---- */
let skTab=0,skAt='vel',skArm=null;
function openSkills(t){skillsEnsure();mode='csk';skTab=t??(pendPerks()?2:pendLearn()?1:0);skArm=null;uiFocus=null;if(skTab===2){skAt=AK.find(a=>[0,1,2].some(m=>perkOpen(a,m)))||skAt}}
function badge(x,y,n){Rh(x,y,18,16,'#05071a');Rh(x+1,y+1,16,14,RED);uT(String(n),x+9,y+4,WHITE,'center')}
function drawSkills(){hi(()=>{skillsEnsure();uiBegin();uiBg();subHeader('evo','EVOLUCAO',money$(car.money));
  const pn=pendPerks(),ln=pendLearn();
  [['ATRIBUTOS',0],['GOLPES',ln],['HABILIDADES',pn]].forEach(([l,n],i)=>{const x=[6,104,190][i],w=[94,82,124][i],on=skTab===i,f=uiHit('st'+i,x,46,w,28,()=>{skTab=i;skArm=null});uPanel(x,46,w,28,on?'#2b3a86':'#141a40',on?ACC:'#3a4488');uT(l,x+w/2,57,on?ACC:MUT,'center');if(n)badge(x+w-14,40,n);if(f)uFocus(x,46,w,28)});
  if(skTab===0)drawSkAttr();else if(skTab===1)drawSkShots();else drawSkPerks();
  uVignette();uiEnd()})}
function drawSkAttr(){
  uT('TOQUE PARA MUDAR O FOCO DO TREINO',160,86,MUT,'center');
  AK.forEach((k,i)=>{const y=102+i*92,v=save.attr[k],foc=car.focus===k,bn=attrBonus(k),f=uiHit('a'+k,6,y,308,84,()=>{car.focus=k;store();sfx.ui()});
    uPanel(6,y,308,84,'#1a2254',foc?ACC:'#3a4488');uT(ATN[k],16,y+12,foc?ACC:WHITE,'left',16);uT(String(v)+(bn?signed(bn):''),304,y+12,ACC,'right',16);
    const bx=16,bw=288;Rh(bx,y+36,bw,10,'#05071a');uGrad(bx+1,y+37,Math.round((bw-2)*v/99),8,foc?'#ffe27a':'#7cf0a8',foc?'#c8901c':'#2f9a5a',3);
    MARKS.forEach((m,j)=>{const x=bx+Math.round(bw*m/99),c=perkAt(k,j)?GRN:v>=m?RED:'#8a92c8';Rh(x-1,y+33,3,16,'#05071a');Rh(x,y+33,1,16,c);uT(String(m),x,y+52,c,'center')});
    if(v<99){Rh(bx,y+66,bw,3,'#05071a');Rh(bx,y+66,Math.round(bw*clamp(car.prog[k]/costAt(v),0,1)),3,BLU)}
    uT(foc?'FOCO DO TREINO':'',16,y+72,ACC);if(f)uFocus(6,y,308,84)});
  uT('NOS MARCOS 60, 75 E 90 VOCE',160,482,WHITE,'center');uT(CONT+'ESCOLHE UMA HABILIDADE',160,496,WHITE,'center');
  uT('NOS JOGOS SOBE O QUE VOCE MAIS USA',160,520,MUT,'center');
}
function drawSkShots(){
  SKL.forEach((s,i)=>{const y=80+i*39,c=car.skl[s.k],lock=c.l===0,miss=lock?learnState(s):null,ok=lock&&!miss,rich=ok&&car.money>=learnCost(s),id='s'+s.k,arm=skArm===id;
    const f=uiHit(id,6,y,308,36,()=>{if(!ok){skArm=null;return}if(!rich){sfx.fault();return}if(arm){skArm=null;learn(s)}else{skArm=id;sfx.ui()}});
    uPanel(6,y,308,36,lock?'#12163a':'#1a2254',ok?GRN:lock?'#2a3060':'#3a4488');
    uT(s.n,14,y+7,lock?(ok?WHITE:MUT):WHITE);uT(s.cmd,306,y+7,lock?'#6a72a8':BLU,'right');
    if(lock){uT(arm?'TOQUE DE NOVO PARA CONFIRMAR':miss?'PRECISA: '+miss:'APRENDER',14,y+21,arm?ACC:miss?'#8a92c8':GRN);if(!arm&&!miss)uT(money$(learnCost(s)),306,y+21,rich?GRN:RED,'right')}
    else{for(let j=0;j<3;j++){Rh(14+j*14,y+20,11,9,'#05071a');Rh(15+j*14,y+21,9,7,j<c.l?ACC:'#2a3060')}
      uT(s.d[c.l-1],62,y+21,c.l===3?GRN:MUT);
      if(c.l<3){Rh(236,y+22,70,5,'#05071a');Rh(237,y+23,Math.round(68*clamp(c.x/s.x[c.l-1],0,1)),3,BLU)}else uT('MAXIMO',306,y+21,GRN,'right')}
    if(f)uFocus(6,y,308,36)});
  uT('O GOLPE SOBE DE NIVEL COM O USO',160,522,MUT,'center');uT(car.coach?'TECNICO: 40% DE DESCONTO':'COM TECNICO, APRENDER CUSTA MENOS',160,536,car.coach?GRN:MUT,'center');
}
function drawSkPerks(){
  AK.forEach((k,i)=>{const x=6+i*78,on=skAt===k,n=[0,1,2].filter(m=>perkOpen(k,m)).length,f=uiHit('p'+k,x,82,74,40,()=>{skAt=k;skArm=null;sfx.ui()});uPanel(x,82,74,40,on?'#2b3a86':'#141a40',on?ACC:'#3a4488');uT({vel:'VELOC.',for:'FORCA',pre:'PRECISAO',top:'P/ CIMA'}[k],x+37,90,on?ACC:MUT,'center');uT(String(save.attr[k]),x+37,105,WHITE,'center');if(n)badge(x+54,102,n);if(f)uFocus(x,82,74,40)});
  for(let m=0;m<3;m++){const y=130+m*134,got=perkAt(skAt,m),open=perkOpen(skAt,m);
    uT('MARCO '+MARKS[m],14,y+2,open?ACC:got?GRN:MUT);uT(got?'ESCOLHIDA':open?'ESCOLHA UMA':'FALTAM '+(MARKS[m]-save.attr[skAt]),306,y+2,open?ACC:got?GRN:MUT,'right');
    PERKS[skAt][m].forEach((p,o)=>{const x=6+o*156,mine=got===p,off=got&&!mine,id='k'+p[0],arm=skArm===id,f=uiHit(id,x,y+16,152,110,()=>{if(!open){skArm=null;return}if(arm){skArm=null;choosePerk(p[0])}else{skArm=id;sfx.ui()}});
      uPanel(x,y+16,152,110,mine?'#1c4a3a':open?'#1f2a68':'#12163a',mine?GRN:arm?ACC:open?'#6b8cff':'#2a3060');
      uT(p[1],x+76,y+28,off?'#5a6294':mine?GRN:open?WHITE:MUT,'center');Rh(x+20,y+42,112,1,off?'#2a3060':'#4a56a0');
      wrap(p[2],17).slice(0,4).forEach((l,j)=>uT(l,x+76,y+50+j*12,off?'#4a5284':open||mine?'#c8d0ff':'#7a82b8','center'));
      if(arm)uT('TOQUE DE NOVO',x+76,y+110,ACC,'center');else if(mine)uT('ATIVA',x+76,y+110,GRN,'center');
      if(f)uFocus(x,y+16,152,110)})}
  uT('A ESCOLHA E PARA SEMPRE',160,540,MUT,'center');
}
function skillsInput(){if(uiTap())return;if(uiInput())return;if(back()){if(skArm){skArm=null;return}mode='career';carTab=0;uiFocus=null}}
