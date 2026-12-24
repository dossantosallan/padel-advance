/* ---------- ajuste fino do golpe ----------
   ANEL (Opções): largura da janela do tempo. Aprendizado: o viés médio do toque (atraso do aparelho ou do
   dedo) vira tolerância extra só do lado em que ele acontece, até 3 quadros. O anel fica verde exatamente
   enquanto o golpe conta como limpo, e o ponto em que ele fecha não muda: assim o ajuste não "foge". */
const RING_N=['CURTO','NORMAL','LONGO'],RING_W=[2.4,3.6,5.2],QUAL_N=['AUTO','ALTA','LEVE'];
const ringOpt=()=>{const v=save.opts.ring;return v===0||v===2?v:1};
/* tela de opções em três grupos: imagem, jogo, som */
const OPT_ORD=[0,1,6,15,12,11, 13,14,10,3,2,8,4, 5,7,9],OPT_GAP=OPT_ORD.map((_,i)=>i<6?0:i<13?5:10);
const OPT_TIP={14:'TEMPO PARA SOLTAR',15:'AUTO: SE AJUSTA SO',13:'VOCE SOLTA NA HORA',10:'MOSTRAR NA BOLA',3:'ONDE A BOLA CAI',2:'NO 40 IGUAIS',12:'DESENHO DOS ATLETAS',4:'TAMANHO NA TELA'};
const TC_MAX=3,TC_MIN=12;
const tcOf=()=>save.tc||(save.tc={n:0,m:0});
function timeComp(){if(assistOn()||twoP||demo)return 0;const t=save.tc;if(!t||t.n<TC_MIN||Math.abs(t.m)<.5)return 0;return clamp(t.m,-TC_MAX,TC_MAX)}
/* erro que conta: zero entre o centro do anel e o seu centro habitual */
function timeFix(h,e){if(h!==P[0])return e;const c=timeComp();return c<0?(e<c?e-c:e<0?0:e):(e>c?e-c:e>0?0:e)}
function tcLearn(raw){if(assistOn()||twoP||demo||Math.abs(raw)>7)return;const t=tcOf(),k=Math.max(.05,1/(t.n+1));t.m=+(t.m+(raw-t.m)*k).toFixed(3);t.n=Math.min(9999,t.n+1)}
/* chamado em cada golpe solto pelo jogador: conta para o resumo, compensa e aprende */
function timeNote(h,err){
  if(h!==P[0])return err;
  const e=timeFix(h,err);
  if(mst&&!demo){mst.tm=(mst.tm||0)+1;if(Math.abs(e)<=timeWin(h))mst.tok=(mst.tok||0)+1}
  tcLearn(err<-REL_T?-REL_T-(-REL_T-err)/2:err);   /* além do alcance o atraso conta em dobro no golpe */
  return e;
}
/* ---------- resumo da partida: erro forçado ou não e o golpe que mais rendeu ---------- */
let prevHit=null;
const _doHitTune=doHit;
doHit=function(p,...a){prevHit={p:lastHitter,t:lastShot.type};return _doHitTune(p,...a)};
const FORCED=.35;
const _pointTune=point;
point=function(w,why){
  if(mst&&!demo&&kind!=='train'&&st!=='point'){
    const me=P[0],own=['FORA!','NA REDE','NAO PASSOU'].includes(why),big=['WINNER!','POR 3!','POR 4!','NA FITA!'].includes(why);
    if(w===1&&lastHitter===me){if(why==='DUPLA FALTA')mst.nf=(mst.nf||0)+1;else if(own){if(me.stress>=FORCED)mst.fo=(mst.fo||0)+1;else mst.nf=(mst.nf||0)+1}}
    /* rendeu: winner seu, ou erro deles logo depois da sua bola */
    if(w===0){const t=big&&lastHitter===me?lastShot.type:own&&lastHitter&&lastHitter.team===1&&prevHit&&prevHit.p===me?prevHit.t:null;if(t){mst.gain=mst.gain||{};mst.gain[t]=(mst.gain[t]||0)+1}}
  }
  return _pointTune(w,why);
};
const SUM_N=t=>t==='serve'?'SAQUE':SHOT_N[t]||(SKM[t]?SKM[t].n:t);
const bestGain=g=>{let k=null;for(const t in g||{})if(!k||g[t]>g[k])k=t;return k};
const pct=(a,c)=>Math.round(a/c*100)+'%';
function matchSummary(){
  if(!mst||kind==='2p'||kind==='train'||!(mst.sv+mst.win+mst.err>0))return null;
  const k=bestGain(mst.gain),R_=[];
  R_.push(['GOLPES NO TEMPO',assistOn()?'ASSISTIDO':mst.tm?pct(mst.tok||0,mst.tm):'-']);
  R_.push(['BOLAS VENCEDORAS',String(mst.win)]);R_.push(['ERROS FORCADOS',String(mst.fo||0)]);R_.push(['ERROS NAO FORCADOS',String(mst.nf||0)]);
  R_.push(['GOLPE QUE MAIS RENDEU',k?SUM_N(k)+' '+mst.gain[k]:'-']);
  return R_;
}
function drawSummary(y){
  const S=matchSummary();if(!S)return;
  hi(()=>{uPanel(12,y*2,296,S.length*18+14,'#10163a','#3a4488');
    S.forEach(([l,v],i)=>{uT(l,24,y*2+12+i*18,MUT);uT(v,296,y*2+12+i*18,i===0?GRN:i===4?ACC:WHITE,'right')})});
}
const _statsTune=statsSave;
statsSave=function(win){_statsTune(win);const S=save.stats;if(!S||!mst||demo||kind==='train'||kind==='2p')return;for(const k of['tm','tok','fo','nf'])S[k]=(S[k]||0)+(mst[k]||0);S.mt=(S.mt||0)+1};
