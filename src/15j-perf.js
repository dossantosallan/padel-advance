/* ---------- desempenho ----------
   Quadra e fundo viram uma imagem só; a vinheta é pré-desenhada. Em QUALIDADE AUTO, um medidor em janelas
   de 2 s desce um degrau depois de duas janelas ruins e só sobe depois de um bom tempo com folga.
   Se a subida não se sustenta, a próxima espera dobra: nada fica piscando entre degraus.
   1: sem reflexo dos atletas no vidro e sombra única; 2: atletas a cada 3 quadros, vinheta embutida;
   3: sem brilho da bola, marcas e poeira. */
let perfLv=0;
const PF_WIN=2000,PF_MAX=3,pf={t:0,n:0,busy:0,cap:0,bad:0,good:0,skip:1,need:5,upAt:-1e9,clock:0};
function perfReset(){Object.assign(pf,{t:0,n:0,busy:0,cap:0,bad:0,good:0,skip:1,need:5,upAt:-1e9});perfLv=save.opts.qual===2?PF_MAX:0}
function perfTick(dt,busy){
  const q=save.opts.qual||0;
  if(q){perfLv=q===2?PF_MAX:0;return}
  if(mode!=='game'||paused||dt>250||document.hidden){pf.t=pf.n=pf.busy=pf.cap=0;return}
  pf.t+=dt;pf.n++;pf.busy+=busy;pf.clock+=dt;if(dt>30&&dt<36.5)pf.cap++;
  if(pf.t<PF_WIN)return;
  const iv=pf.t/pf.n,bz=pf.busy/pf.n,cap=pf.cap/pf.n>.85&&bz<9;   /* 30 q/s cravados com o jogo leve = economia de bateria, não falta de folga */
  pf.t=pf.n=pf.busy=pf.cap=0;
  if(pf.skip>0){pf.skip--;return}
  if(!cap&&(iv>19.5||bz>14)){
    pf.good=0;
    if(++pf.bad>=2&&perfLv<PF_MAX){perfLv++;pf.bad=0;pf.skip=1;if(pf.clock-pf.upAt<25000)pf.need=Math.min(60,pf.need*2)}
  }else{
    pf.bad=0;
    if(perfLv>0&&(cap||iv<17.6)&&bz<7){if(++pf.good>=pf.need){perfLv--;pf.good=0;pf.skip=1;pf.upAt=pf.clock}}else pf.good=0;
  }
}
perfReset();
let vigC=null;
function vigCanvas(){if(!vigC){const[c,g]=hdMk(HW,HH);const v=g.createRadialGradient(HW/2,HH/2,HH*.3,HW/2,HH/2,HH*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,12,.4)');g.fillStyle=v;g.fillRect(0,0,HW,HH);vigC=c}return vigC}
function drawVignette(){cx.drawImage(vigCanvas(),0,0,CW,CH)}
/* fundo + quadra num canvas opaco; refeito só quando um dos dois muda */
const arenaM=[null,null];
function arenaCanvas(){
  const bg=getBg(),ct=getCourt(),vi=perfLv>=2?1:0;let m=arenaM[vi];
  if(!m||m.bg!==bg||m.ct!==ct){const[c,g]=m?[m.c,m.g]:hdMk(HW,HH);g.drawImage(bg,0,0);g.drawImage(ct,0,0);if(vi)g.drawImage(vigCanvas(),0,0);m=arenaM[vi]={c,g,bg,ct}}
  return m.c;
}
function drawArena(){
  if(crowdOn()){cx.drawImage(getBg(),0,0,CW,CH);drawCrowd();cx.drawImage(getCourt(),0,0,CW,CH);if(perfLv>=2)drawVignette()}
  else cx.drawImage(arenaCanvas(),0,0,CW,CH);
  adTexts();
}
/* a câmera anda poucos pixels: repete só a faixa que ficaria descoberta */
function arenaEdges(dx,dy){
  if(!dx&&!dy)return;const m=arenaCanvas(),a=Math.min(CW,Math.abs(dx)+1),b2=Math.min(CH,Math.abs(dy)+1);
  if(dx)cx.drawImage(m,dx>0?0:HW-a*2,0,a*2,HH,dx>0?0:CW-a,0,a,CH);
  if(dy)cx.drawImage(m,0,dy>0?0:HH-b2*2,HW,b2*2,0,dy>0?0:CH-b2,CW,b2);
}
/* atletas: os quatro não são redesenhados no mesmo quadro; no modo leve, a cada 3 quadros */
const _spritePerf=drawSpriteHD;
drawSpriteHD=function(p,X,Y){
  const a=p._an;
  if(rigOn()&&!silH&&a&&a.first===1&&mode==='game'){
    if(!a.stag){a.stag=1;if(p.homeX>50&&a.f===frame-2)return holdSprite(p,X,Y,a)}
    if(perfLv>=2&&frame-a.f===2)return holdSprite(p,X,Y,a);
  }
  return _spritePerf(p,X,Y);
};
function holdSprite(p,X,Y,a){const f=a.f;a.f=frame-1;const r=_spritePerf(p,X,Y);a.f=f;return r}
const _marksPerf=drawMarks;drawMarks=function(){if(perfLv<3)_marksPerf()};
const _dustPerf=fxDust;fxDust=function(x,y,v){if(perfLv<3)_dustPerf(x,y,v)};
