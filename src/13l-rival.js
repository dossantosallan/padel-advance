/* ---------- rival da sua geração ----------
   Uma dupla que estreia com a carreira. car.rv = {k: chave em car.teams, w/l: suas vitórias e derrotas, kit, heat: temperatura
   (-3 respeito a 3 briga), form: fase, ahead: quem está na frente no ranking, end: 1 = mostrar desfecho, 2 = visto}.
   O nível persegue o seu em passos pequenos, com fase própria: dá para ultrapassar e abrir distância. */
const RV_KIT=[{shirt:'#7a1030',shirt2:'#f2f2f2',pat:2,shorts:'#1b1b1b',rktC:'#ef3e36',shoe:'#e8e8e8'},{shirt:'#ff7a00',shirt2:'#1b1b1b',pat:3,shorts:'#1b1b1b',rktC:'#ff7a00',shoe:'#1b1b1b'},{shirt:'#0a7a7a',shirt2:'#ffd23f',pat:1,shorts:'#063a3a',rktC:'#ffd23f',shoe:'#e8e8e8'}];
const RV_DUO=[[['DARIO FALCAO','short','#1b1b1b',1],['LUCA VENTO','short','#d9a441',0]],[['RITA BRASA','tail','#c0392b',0],['MEL TEMPLO','long','#1b1b1b',3]],[['IAGO LANCA','short','#8a4b20',2],['NILO FERRO','bald','#1b1b1b',4]],[['CORA RAIO','long','#1b1b1b',2],['DORA NEVE','tail','#e0e0e0',0]]];
const RV_STY=['equil','rede','canhoto'];
const mySk0=()=>.55*myLevel()+.45*PL_(car.partner).sk+car.chem*.25;
function rivalBorn(){
  const sk=+clamp(mySk0()+.25,.3,3.6).toFixed(2),sh=SHIRTS[save.me.shirt],kit=sh==='#ef3e36'||sh==='#ff5ca8'?2:sh==='#ffb000'?0:(Math.random()*3)|0;
  const k=specAdd(RV_DUO[(Math.random()*RV_DUO.length)|0],sk,RV_STY[(Math.random()*3)|0],car.age||19);for(const i of car.teams[k])car.players[i].sp=2;
  /* carreira em andamento: ele já vem fazendo o mesmo caminho */
  const pp=Math.round(car.myPts*.9);for(const i of car.teams[k])car.players[i].pts=Math.max(car.players[i].pts,pp);
  car.rv={k,w:0,l:0,kit,heat:0,form:0,ahead:null,end:0};pushNews('PROMESSAS DA GERACAO: '+teamKeyName(k));
}
/* ---- presença nos torneios: mais comum nas fases finais ---- */
function rivalEnter(t,bossRd,bossK){
  const R_=car.rv;if(!R_)return;const big=['MS','MF','P2','P1','MA','FI'].includes(t.code),fin=chN()===5&&!car.chap.g.duel&&big;
  if(!fin&&Math.random()>.5)return;
  let m=bossRd===2?4:bossRd===4?2:Math.random()<.6?2:4;if(t.cur.length<m)m=2;
  if(drawPut(t,R_.k,m,[bossK,-1])){t.rvK=R_.k;t.rvSure=fin}
}
/* ---- ritmo do rival ---- */
function rivalWeek(){
  const R_=car.rv;if(!R_)return;R_.form=clamp((R_.form||0)*.96+rnd(-.05,.05),-.22,.22);
  const off=Math.max(.04,.26-.05*(car.season-1)),tg=clamp(mySk0()+off+R_.form,.3,3.65);
  for(const i of car.teams[R_.k]){const p=car.players[i];p.sk=+clamp(p.sk+clamp((tg-p.sk)*.08,-.012,car.season<2?.05:.035)+rnd(-.006,.008),.3,3.65).toFixed(3)}
  if(car.week>=SEASON_W)return;
  const a=rivalAhead();if(R_.ahead!=null&&a!==R_.ahead&&car.week>1)pushNews(a?teamKeyName(R_.k)+' PASSAM VOCES NO RANKING':'VOCES PASSAM '+teamKeyName(R_.k)+' NO RANKING');R_.ahead=a;
  if(R_.end<1&&Math.random()<.11)pushNews(teamKeyName(R_.k)+': '+rivalTalk());
}
const rvPts=()=>car.teams[car.rv.k].reduce((s,i)=>s+PL_(i).pts,0);
const rivalAhead=()=>car.circ==='BR'?bptOf(car.rv.k)>bptOf(-1):rvPts()>car.myPts+PL_(car.partner).pts;
function rivalRank(){const br=car.circ==='BR',L_=br?bptList():teamList(),i=L_.findIndex(t=>t.k===car.rv.k)+1;return i?(br?'BPT ':'DUPLA ')+i+'o':rivalAhead()?'NA SUA FRENTE':'ATRAS DE VOCES'}
/* nova temporada: quando você muda de circuito, ele dá um jeito de ir junto */
function rivalSeason(was){
  const R_=car.rv;if(!R_)return;R_.ahead=null;
  if(car.circ==='EU'&&was==='BR'){const L_=teamList(),i=L_.findIndex(t=>t.k===R_.k);if(i>=EU_SLOTS-6){const v=Math.ceil(L_[EU_SLOTS-8].pts/2)+1;for(const j of car.teams[R_.k])PL_(j).pts=v}pushNews(teamKeyName(R_.k)+' TAMBEM VAO PARA A GIRA')}
}
/* ---- falas ---- */
const pickOf=a=>a[(Math.random()*a.length)|0];
function rivalLine(){
  const R_=car.rv,d=R_.w-R_.l,h=R_.heat||0;
  if(chN()===5&&car.chap.g.duel||R_.end)return pickOf(['SEM BRIGA HOJE. SO BOM PADEL.','AINDA E BOM TE VER DO OUTRO LADO.']);
  if(R_.w+R_.l===0)return pickOf(['ESTREIA DOS DOIS. SO UM VAI LEMBRAR DELA COM CARINHO.','DIZEM QUE VOCE E A PROMESSA. ENGRACADO, DIZEM ISSO DE MIM.']);
  if(chN()===5)return pickOf(['ANOS NISSO E TERMINA AQUI, NOS DOIS.','O TOPO FICOU PEQUENO PARA NOS DOIS.']);
  if(h>=2)return pickOf(['LI SUA ENTREVISTA. TROUXE A RESPOSTA NA RAQUETE.','FALOU DEMAIS. AGORA JOGA.']);
  if(d<=-3)return pickOf(['JA PERDI A CONTA. VOCE NAO, NE?','PODE DEIXAR, EU PEGO LEVE. MENTIRA.']);
  if(d<0)return pickOf(['HOJE EU AUMENTO A VANTAGEM.','DE NOVO VOCE? JA SEI COMO TERMINA.']);
  if(d===0)return pickOf(['TUDO IGUAL ENTRE NOS. HOJE DESEMPATA.','NEM VOCE NEM EU. AINDA.']);
  if(h<=-2)return pickOf(['VOCE ESTA NA FRENTE COM JUSTICA. POR ENQUANTO.','BOM JOGO. QUE VENCA O MELHOR.']);
  if(d<3)return pickOf(['APROVEITE A FRENTE ENQUANTO DURA.','ESTUDEI CADA JOGO QUE PERDI PRA VOCE.']);
  return pickOf(['CANSEI DE SER O SEU DEGRAU.','UMA HORA A CONTA CHEGA. HOJE SERVE.']);
}
function rivalTalk(){const d=car.rv.w-car.rv.l;return pickOf(d<0?['ELES MELHORARAM, MAS NAO O BASTANTE','A GERACAO JA TEM DONO']:d>0?['VAMOS VIRAR ESSE PLACAR','ELES NAO ESTAO TAO LONGE ASSIM']:['NOSSA GERACAO TEM DUAS DUPLAS','VAI SER ASSIM POR ANOS'])}
/* ---- resultado ---- */
function rivalDone(win,t,o){
  const R_=car.rv,C=car.chap,nm=teamKeyName(o);if(win)R_.w++;else R_.l++;car.h2h[o]={w:R_.w,l:R_.l};t.rvR=win?'w':'l';
  if(!spMsg)spMsg=(win?'RIVAL VENCIDO ':'RIVAL VENCEU ')+R_.w+'-'+R_.l;
  if(win&&(C.n!==3||!CATS[t.code].nat))chapX('rv');
  pushNews(nm+': '+(win?pickOf(['HOJE FOI DELES. HOJE.','PERDEMOS NOS DETALHES','ANOTEI TUDO']):pickOf(['EU AVISEI','MAIS UM NA CONTA','FACIL NAO FOI, MAS FOI'])));
  if(win&&C.n===5&&!C.g.duel&&['MS','MF','P2','P1','MA','FI'].includes(t.code)){C.g.duel=1;R_.end=1;R_.city=t.city;pushNews('FIM DE UMA RIVALIDADE: '+R_.w+' A '+R_.l)}
}
/* ---- entrevista ---- */
Object.assign(INTV,{
  rvw:{q:'VENCEU SEU MAIOR RIVAL. E AGORA?',a:[{t:'RESPEITO MUITO ESSA DUPLA',fx:{heat:-1,pmor:.06}},{t:'ELES QUE CORRAM ATRAS',fx:{heat:1,money:.5}},{t:'JA PENSO NO PROXIMO TREINO',fx:{gain:.25}}]},
  rvl:{q:'PERDEU PARA O RIVAL. DOEU?',a:[{t:'MERECERAM. PARABENS A ELES',fx:{heat:-1,pmor:.05}},{t:'NA PROXIMA A HISTORIA MUDA',fx:{heat:1,gain:.25}},{t:'E SO MAIS UM JOGO',fx:{cond:5}}]},
  chf:{q:'COMO SE VENCE UMA DUPLA DESSAS?',a:[{t:'ESTUDAMOS O PONTO FRACO',fx:{gain:.35}},{t:'MEU PARCEIRO NAO TREMEU',fx:{pmor:.12,chem:.03}},{t:'QUEM APOIA ACREDITOU',fx:{money:.8}}]}});
const _kindRv=intvKind;
intvKind=function(t){if(!t.injured){if(t.bossR==='w')return'chf';if(t.rvR&&Math.random()<.8)return t.rvR==='w'?'rvw':'rvl'}return _kindRv(t)};
const _answerRv=answerInterview;
answerInterview=function(i){
  const f=INTV[intv.k].a[i].fx,R_=car.rv;_answerRv(i);if(!R_)return;
  if(f.heat){R_.heat=clamp((R_.heat||0)+f.heat,-3,3);intv.done.out.push(f.heat>0?['RIVALIDADE ESQUENTA',RED]:['RIVALIDADE COM RESPEITO',BLU])}
  car.h2h[R_.k]={w:R_.w,l:R_.l};store()};
/* ---- desfecho no capítulo 5 ---- */
function drawRivEnd(){
  const R_=car.rv,d=R_.w-R_.l,D=duoLook(R_.k,1),M=duoLook(-1,1);
  uT('FIM DE UMA RIVALIDADE',160,14,'#ff9ae8','center');uT(teamKeyName(R_.k),160,30,WHITE,'center',12);
  Rh(14,54,292,204,'#05071a');cx.drawImage(sceneCanvas(GEO[R_.city]?R_.city:'BARCELONA'),16,56,288,160);Rh(16,56,288,160,'rgba(40,10,60,.35)');Rh(16,196,288,60,'#1c4cae');Rh(16,196,288,2,'#e8fbff');
  drawFig(D[0],58,244,2);drawFig(D[1],118,236,2);drawFig(M[1],204,236,2);drawFig(M[0],262,244,2);
  uPanel(6,270,308,54,'#2a1230','#ff9ae8');uT('PLACAR FINAL',160,280,MUT,'center');uT(R_.w+' x '+R_.l,160,298,d>=0?GRN:WHITE,'center',16);
  const T=(R_.heat||0)>=2?['VOCE FALOU MUITO TODOS ESSES ANOS.','O PIOR E QUE TINHA RAZAO.']:(R_.heat||0)<=-2?['NUNCA PRECISEI TE ODIAR','PARA QUERER TE VENCER.']:['EU PASSEI A CARREIRA OLHANDO','PARA VER ONDE VOCE ESTAVA.'];
  const U=d>=3?['VOCE FOI A MELHOR DUPLA DA GERACAO.','EU SO CHEGUEI PERTO.']:d>=0?['FOI NO DETALHE. SEMPRE FOI.','OBRIGADO POR ME FAZER MELHOR.']:['NO TOTAL EU GANHEI MAIS VEZES.','MAS O JOGO QUE IMPORTAVA E SEU.'];
  uPanel(6,334,308,112,'#141a40','#3a4488');uT(PL_(car.teams[R_.k][0]).n+':',18,346,'#ff9ae8');[...T,'',...U].forEach((l,i)=>uT(l,18,364+i*15,WHITE));
  uT('DAQUI PRA FRENTE, SO RESPEITO',160,464,MUT,'center');
  okBtn(496,'APERTAR A MAO',()=>{R_.end=2;R_.heat=-3;car.chap.hap=(car.chap.hap||0)+3;pushNews('RIVAIS SE ABRACAM NA REDE');store();mode='career';uiFocus=null;sfx.fanfare()});
}
