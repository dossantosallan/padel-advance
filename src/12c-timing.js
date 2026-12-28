/* ---------- golpe no tempo, mira, pressão e leitura do rival ----------
   Segurar A/B arma o golpe; soltar bate. A raquete leva REL_T quadros até a bola: o melhor é soltar
   pouco antes de ela chegar. "Assistido" (Opções) bate sozinho, com qualidade boa mas nunca perfeita. */
const REL_T=4;
const assistOn=()=>!!save.opts.assist;
let shotN=0;
/* quando a bola chega ao ponto ideal, se o jogador ficar onde está: {t0,t,end} em quadros */
function idealEta(h){
  if(!canHit(h))return null;
  const s={x:b.x,y:b.y,z:b.z,vx:b.vx,vy:b.vy,vz:b.vz,w:b.w,sv:b.sv,spin:b.spin,kickV:b.kickV,out:b.out,corner:b.corner||0},zm=zmOf(h),rc=rcOf(h);
  let bn=b.bounces,t0=-1,best=-1,bc=1e9,end=-1,bdx=0;const rm=rmOf(h),tm=h.team===0?1:-1;
  for(let t=0;t<46;t++){
    if(t>0){let stop=false;physics(s,e=>{if(e==='floor'){if(sideOf(s.y)!==h.team&&bn===0)stop=true;bn++}if(e==='out')stop=true});if(stop||bn>1)break}
    if(sideOf(s.y)!==h.team||(b.mustBounce&&bn===0))continue;
    const lat=(s.x-h.x)*rm,dep=(s.y-h.y)*tm,ok=s.z<=zm&&Math.hypot(lat/(lat>=0?14:11),dep/12)<=rc;
    if(!ok){if(t0>=0)break;continue}
    if(t0<0)t0=t;end=t;
    const c=Math.abs(dep+1)+Math.max(0,Math.abs(lat)-7)*.7;if(c<bc){bc=c;best=t;bdx=s.x-h.x}
  }
  return t0<0?null:{t0,t:best,end,dx:bdx};
}
/* erro de tempo (quadros) → qualidade 0 a 1; precisão alarga a janela */
const timeWin=h=>RING_W[ringOpt()]+(h===P[0]&&perk('relogio')?2.4:0);
const timeQ=(h,err)=>1-clamp((Math.abs(err)-timeWin(h))/(6.5+1.1*attrOf(h).pre),0,1);
/* mira contínua: -2 a 2 → largura da quadra */
const aimX=a=>{const m=Math.abs(a),s=Math.sign(a);return 50+s*(m<=1?m*22:22+(m-1)*18)};
/* quanto o golpe sai forçado: esticado, correndo, bola rápida, baixa, cansaço (0 a 1) */
function stressOf(p){
  const lat=(b.x-p.x)*rmOf(p),dep=depthOf(p),ext=Math.hypot(lat/(lat>=0?14:11),dep/12),mv=Math.hypot(p.vx||0,p.vy||0),inS=Math.hypot(b.vx,b.vy);
  return clamp(.5*Math.max(0,(ext-.5)/.5)*(p===P[0]&&perk('muralha')?.45:1)+(lastHitter&&lastHitter.team!==p.team&&!b.serving&&lastShot.hv||0)+.42*clamp((mv-.25)/.75,0,1)+.24*clamp((inS-1.5)/1.8,0,1)+(b.z<3&&b.bounces?.1:0)+.3*Math.max(0,.75-p.stam)+(b.serving||!lastHitter||lastHitter.team===p.team||lastShot.type==='serve'?0:((lastShot.q||.58)-.58)*(isHuman(lastHitter)?.85:.35)),0,1);
}
/* que golpe sai agora, com a bola nesta altura */
function humanType(h,z,wall){const t=humanWant(h,z,wall);return h===P[0]?allowShot(t):t}
function humanWant(h,z,wall){
  const C=h.ctrl.cur,deepPos=Math.abs(h.y-NET)>55;
  if(wall&&z>9&&deepPos&&h.ctype==='a'&&!C.up)return'bajada';
  if(z>16)return h.ctype==='b'?'bandeja':C.up?'vibora':C.down?'rulo':'smash';
  if(h.ctype==='b')return C.up?'chiquita':'lob';
  return C.up?'drop':'drive';
}
/* marca do alvo no chão, no ponto em que o golpe deve cair */
function aimMark(h){
  const C=h.ctrl.cur,pow=.25+.75*h.charge,ty=humanType(h,Math.max(b.z,h.eta&&h.eta.t<3?b.z:0),b.offWall),a=h.aim||0;
  let x=Math.abs(a)<.15?50:aimX(a),y;
  if(ty==='lob')y=C.down?lerp(16,4,pow):lerp(30,6,pow);else if(ty==='chiquita')y=lerp(84,74,pow);else if(ty==='bajada')y=lerp(40,14,pow);
  else if(ty==='rulo')y=40;else if(ty==='smash')y=x<20||x>80?60:53;else if(ty==='bandeja')y=lerp(26,10,pow);else if(ty==='vibora'){y=lerp(36,16,pow);x=x<50?10:90}
  else if(ty==='drop')y=lerp(88,70,pow);else y=C.down?lerp(20,6,pow):lerp(46,16,pow);
  return{x,y:h.team===0?y:L-y,type:ty};
}
function drawAimHD(){
  for(const h of P){if(!isHuman(h)||h.hidden||st!=='play'||!(h.charging||h.rel>0||h.relWait>0)||!canHit(h))continue;
    const m=aimMark(h),[x,y]=P2(m.x,m.y,0),pul=1+Math.sin(frame*.25)*.12,col=h===P[0]?'255,210,63':'127,208,255',k=zs(m.y)/zs(L)*pul;
    hi(()=>{cx.strokeStyle='rgba(5,7,26,.55)';cx.lineWidth=4;cx.beginPath();cx.ellipse(x,y,15*k,8*k,0,0,7);cx.stroke();
      cx.strokeStyle=`rgba(${col},.95)`;cx.lineWidth=2;cx.beginPath();cx.ellipse(x,y,15*k,8*k,0,0,7);cx.stroke();
      cx.fillStyle=`rgba(${col},.28)`;cx.beginPath();cx.ellipse(x,y,15*k,8*k,0,0,7);cx.fill();
      cx.fillStyle=`rgb(${col})`;cx.fillRect(Math.round(x)-1,Math.round(y)-3,2,6);cx.fillRect(Math.round(x)-4,Math.round(y)-1,8,2)});
  }
}
/* anel na bola: fecha conforme ela chega; verde = solte */
function drawTimingHD(){
  const h=P[0];if(!isHuman(h)||!h.charging||st!=='play'||!h.eta||save.opts.timing===false||assistOn()||!canHit(h))return;
  const e=h.eta.t-REL_T,[x,y0]=P2(b.x,b.y,b.z),y=y0-2,good=Math.abs(timeFix(h,e))<=Math.round(timeWin(h)),r=5+clamp(e,0,26)*.95;
  hi(()=>{cx.lineWidth=4;cx.strokeStyle='rgba(5,7,26,.6)';cx.beginPath();cx.arc(x,y,r+2,0,7);cx.stroke();cx.lineWidth=2;cx.strokeStyle=good?GRN:e>4?'#ffffff':RED;cx.beginPath();cx.arc(x,y,r+2,0,7);cx.stroke()});
}
/* ---- controle do jogador ---- */
/* mira: com a bola vindo para você, seta para o lado = bola para aquele lado, tenha sido apertada antes ou agora.
   Toque curto = meio do lado; segurar = canto. Seta oposta troca de lado na hora. */
function stepAim(h,C){
  const d=(C.right?1:0)-(C.left?1:0),r0=h.run0||{};
  /* depois de soltar o botão, só completa uma mira que não existia: voltar para a posição não desvia a bola */
  const held=h.charging&&C[h.ctype];
  if(!held&&(Math.abs(h.aim||0)>.3&&!h.aimLate||!d))return;
  if(!held)h.aimLate=true;
  if(d){const a=h.aim||0;h.aim=a*d<.8?d*.8:clamp(a+d/8,-2,2);h.aimRun=d>0?!!r0.right:!!r0.left}
  else if(h.aimRun){h.aim*=.75;if(Math.abs(h.aim)<.15){h.aim=0;h.aimRun=false}} /* era só corrida: volta ao centro */
}
const DIRS=['left','right','up','down'];
function trackDirs(h,C){const d=h.dirT||(h.dirT={left:0,right:0,up:0,down:0});for(const k of DIRS)d[k]=C[k]?d[k]+1:0}
const chRate=h=>(h===P[0]&&perk('curto')?1.35:1)/(44-2*attrOf(h).for);
function armShot(h,C,isA,isServer){
  h.charging=true;h.charge=0;h.ctype=isA?'a':'b';h.lastD=1e9;h.hand=handFor(h);h.aim=0;h.aimRun=false;h.aimLate=false;h.lateC=0;h.eta=null;h.rel=0;h.relWait=0;
  /* seta que já vinha apertada continua sendo corrida; seta nova, com o golpe armado, é mira */
  h.run0={};for(const k of DIRS)h.run0[k]=!isServer&&C[k]&&h.dirT[k]>7;
}
function strike(h,err,contra){
  const pow=.25+.75*(h.charging?h.charge:h.relPow2||0);h.rel=0;h.relWait=0;h.charging=false;
  humanHit(h,pow,contra,err==null||contra?err:timeNote(h,err));
}
/* devolve true se o golpe saiu neste quadro */
function stepStroke(h,C){
  const ok=canHit(h);
  if(h.charging){
    h.charge=Math.min(1,h.charge+chRate(h));h.hand=handFor(h);
    if(h.ctype==='b'&&C.down&&b.bounces>0&&toMyWall(h)&&ok&&(h!==P[0]||shotOk('contra'))){h.eta=null;if(reachInfo(h,1)===1&&depthOf(h)>2){strike(h,0,true);return true}}
    else{
      const e=h.eta=idealEta(h),inR=ok&&reachInfo(h,1)===1;
      if(e){const zz=e.t;h.expZ=b.z+b.vz*zz-.5*G*zz*zz}
      if(assistOn()){if(inR&&(e?e.t<=0:true)){strike(h,null);return true}}
      else if(inR){
        if(!e||e.t<=0){h.lateC++;if(h.lateC>=5||!e||e.end<=0){strike(h,-REL_T-2*h.lateC);return true}}else h.lateC=0;
      }
    }
    if(h.charging&&!C[h.ctype]){
      h.charging=false;h.relPow2=h.charge;
      if(assistOn()){h.swing=SW;h.stype=h.ctype==='b'?'lob':'drive';h.relPow=.25+.75*h.charge}
      else{h.rel=REL_T;h.relWait=14;h.relErr=h.eta?(h.eta.t<=0?-REL_T-2*h.lateC:h.eta.t-REL_T):99}
    }
    return false;
  }
  if(h.rel>0||h.relWait>0){
    if(h.rel>0)h.rel--;else h.relWait--;
    if(!ok){if(h.relWait<=0&&h.rel<=0){h.swing=8;h.stype=h.ctype==='b'?'lob':'drive'}return false}
    if(reachInfo(h,1)===1){const e=idealEta(h);if(!e||e.t<=0||e.end<=0){if(h.relErr===99)h.relErr=10;strike(h,h.relErr);return true}}
    if(h.rel<=0&&h.relWait<=0){h.swing=8;h.stype=h.ctype==='b'?'lob':'drive';h.lbl='NO VAZIO';h.lblT=30}
  }
  return false;
}
/* ---- memória do rival: quem repete é lido ---- */
let hab={n:0,l:0,c:0,r:0,lob:0,x:0};
function habReset(){hab={n:0,l:0,c:0,r:0,lob:0,x:0}}
function habAdd(tx,type){const z=tx<38?'l':tx>62?'r':'c';for(const k of['l','c','r','lob'])hab[k]*=.86;hab[z]+=.14;if(type==='lob')hab.lob+=.14;hab.x+=((tx-50)-hab.x)*.2;hab.n++}
const habShare=k=>k==='lob'?hab.lob/Math.max(.01,1-Math.pow(.86,hab.n)):hab[k]/Math.max(.01,hab.l+hab.c+hab.r);
/* chamado logo depois do golpe do humano: quem adivinhou reage antes */
function readRivals(tx,type){
  if(twoP||demo||kind==='train')return;
  const z=tx<38?'l':tx>62?'r':'c',sh=type==='lob'?habShare('lob'):habShare(z),R_=P.filter(q=>q.team===1);
  if(perk('disfarce')){for(const q of R_)q.readDelay=Math.round(q.readDelay*1.3+3);habAdd(tx,type);return}
  if(hab.n>=6){const s=sk(R_[0]),th=.72-.05*s;
    if(sh>th&&z!=='c'||type==='lob'&&sh>th){for(const q of R_){q.readDelay=Math.round(q.readDelay*.3);q.readErr.x*=.3;q.readErr.y*=.3}
      const q=R_.reduce((a,c)=>Math.abs(c.x-tx)<Math.abs(a.x-tx)?c:a);if(Math.random()<.5){q.lbl='LEU!';q.lblT=34}}
    else if(sh<.16){for(const q of R_){q.readDelay=Math.round(q.readDelay*1.7+3);q.readErr.x*=1.4}if(Math.random()<.4){P[0].lbl='SURPRESA!';P[0].lblT=40}}
  }
  habAdd(tx,type);
}
function habTip(){
  if(twoP||demo||hab.n<6||kind==='train')return null;
  if(habShare('lob')>.5)return'ESPERAM SEU GLOBO';
  if(habShare('r')>.56)return'ESPERAM NA DIREITA';if(habShare('l')>.56)return'ESPERAM NA ESQUERDA';
  return'NAO TE LERAM AINDA';
}
