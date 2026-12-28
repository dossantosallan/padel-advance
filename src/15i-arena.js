/* ---------- arena viva: cidade ao fundo, hora do dia, reflexo e tremor do vidro, marcas no piso, câmera ---------- */
let amb={city:'CHAPECO',tod:0};
const TOD_N=['DIA','ENTARDECER','NOITE'];
function setAmb(){
  const hr=new Date().getHours(),byHour=hr>=6&&hr<17?0:hr<19&&hr>=17?1:2,ks=Object.keys(CITY_ART);
  if(kind==='car'&&car&&car.tour){let c='CHAPECO';try{c=car.tour.city||weekInfo().city||c}catch(_){}
    const n=car.tour.cur.length;amb={city:c,tod:n<=2?2:n===4?1:0}}
  else amb={city:ks[(Math.random()*ks.length)|0],tod:byHour};
}
const todOf=C=>C.night?2:C.roof?-1:amb.tod;
/* céu e cidade por trás do vidro (câmera de fundo), com a luz da hora */
const APRON=[['#5f7f96','#6c8ca2'],['#4a3c5e','#56466a'],['#0b0f21','#10152c']];
const _bgArena=buildBgHD;
buildBgHD=function(C){
  const c=_bgArena(C),t=todOf(C);if(crowdOn()||t<0)return c;
  const g=c.getContext('2d'),aer=CAM===CAMS[0],hz=Math.round(P2(0,0,0)[1]);
  if(!C.night&&!C.beach){ /* piso em volta da quadra na cor da hora */
    const[a,b2]=APRON[t];g.save();g.globalAlpha=t===2?.5:.82;const gr=g.createLinearGradient(0,0,0,HH);gr.addColorStop(0,b2);gr.addColorStop(1,a);g.fillStyle=gr;g.fillRect(0,aer?0:hz,HW,HH);g.restore();
    for(let y=aer?0:hz;y<HH;y+=2)for(let x=0;x<HW;x+=2){const r=hdHash(x+3,y);if(r<.07)gR(g,x,y,2,2,'rgba(255,255,255,.05)');else if(r>.94)gR(g,x,y,2,2,'rgba(0,0,0,.1)')}
    const T=CAM.oy*2,Bt=(CAM.oy+CAM.h)*2,bx=P2(0,L,0)[0],tx=P2(0,0,0)[0];
    if(aer){hdLed(g,T-14,tx-14,HW-tx+14,8,0);hdLed(g,Bt+8,bx-18,HW-bx+18,9,3)}else hdLed(g,Bt+6,Math.max(4,bx-10),HW-Math.max(4,bx-10),10,1)}
  if(!aer){
    let s;try{s=sceneCanvas(amb.city)}catch(_){return c}
    const top=hz-112;g.save();g.beginPath();g.rect(0,0,HW,hz+2);g.clip();
    g.drawImage(s,0,0,1,CSH,0,top,HW/2,CSH*2);g.drawImage(s,CSW-1,0,1,CSH,HW/2,top,HW/2,CSH*2);
    g.drawImage(s,0,0,8,CSH,0,top,16,CSH*2);g.drawImage(s,CSW-8,0,8,CSH,HW-16,top,16,CSH*2);g.drawImage(s,16,top,CSW*2,CSH*2);
    if(t===0){g.fillStyle='rgba(150,185,215,.2)';g.fillRect(0,0,HW,hz+2)}
    else if(t===1){g.globalCompositeOperation='multiply';const q=g.createLinearGradient(0,top,0,hz);q.addColorStop(0,'#7a5aa8');q.addColorStop(.55,'#e08a7a');q.addColorStop(1,'#ffb870');g.fillStyle=q;g.fillRect(0,0,HW,hz+2);
      g.globalCompositeOperation='screen';const w=g.createLinearGradient(0,top,0,hz);w.addColorStop(0,'rgba(60,20,80,.25)');w.addColorStop(1,'rgba(255,140,60,.28)');g.fillStyle=w;g.fillRect(0,0,HW,hz+2)}
    else{g.globalCompositeOperation='multiply';g.fillStyle='#46548f';g.fillRect(0,0,HW,hz+2);g.globalCompositeOperation='screen';const w=g.createLinearGradient(0,top,0,hz);w.addColorStop(0,'rgba(0,0,0,0)');w.addColorStop(1,'rgba(90,100,160,.35)');g.fillStyle=w;g.fillRect(0,0,HW,hz+2);
      g.globalCompositeOperation='source-over';for(let i=0;i<46;i++){const x=hdHash(i,7)*HW,y=top+hdHash(i,9)*60;gR(g,x,y,1,1,i%4?'rgba(230,235,255,.55)':'#ffffff')}
      const d=s.getContext('2d').getImageData(0,0,CSW,56).data;for(let y=14;y<54;y+=2)for(let x=0;x<CSW;x+=2){const k=(y*CSW+x)*4,l=d[k]*.3+d[k+1]*.6+d[k+2]*.1;if(l<95&&d[k+2]>=d[k+1]*.8&&hdHash(x,y)<.3)gR(g,16+x*2,top+y*2,2,3,'#ffd98a')}}
    g.restore();
    /* mureta entre a cidade e a quadra */
    gR(g,0,hz-5,HW,7,t===2?'#151a30':t===1?'#3a2c48':'#48657a');gR(g,0,hz-5,HW,1,'rgba(255,255,255,.25)');
    /* refletores por cima da cidade */
    if(t>0)for(const x of[26,HW-26]){gR(g,x-1,hz-92,3,90,'#20263e');const gl=g.createRadialGradient(x,hz-94,0,x,hz-94,34);gl.addColorStop(0,`rgba(255,250,220,${t===2?.75:.45})`);gl.addColorStop(1,'rgba(255,250,220,0)');g.fillStyle=gl;g.fillRect(x-34,hz-128,68,68);gR(g,x-8,hz-98,17,6,'#fffbe8')}
  }
  return c;
};
/* piso: areia espalhada, juntas do tapete e a luz da hora */
const _courtArena=buildCourtHD;
buildCourtHD=function(C){
  const c=_courtArena(C),g=c.getContext('2d'),t=todOf(C),[mask]=hdMk(HW,HH);mask.getContext('2d').drawImage(c,0,0);
  g.save();
  if(!C.beach)for(let i=0;i<2600;i++){ /* mais areia junto às paredes e no fundo */
    const u=hdHash(i,1),v=hdHash(i,2),e=hdHash(i,3),x=e<.55?u*100:(u<.5?u*24:100-(1-u)*24),y=e<.3?v*200:(v<.5?v*v*90:200-(1-v)*(1-v)*90);
    const[X,Y]=P2(x,y,0);gR(g,X,Y,hdHash(i,4)<.25?2:1,1,`rgba(250,238,205,${(.1+.22*hdHash(i,5)).toFixed(2)})`)}
  if(!C.beach)for(const x of[25,75]){const a=P2(x,0,0),b2=P2(x,L,0);g.strokeStyle='rgba(0,0,30,.07)';g.lineWidth=1;g.beginPath();g.moveTo(...a);g.lineTo(...b2);g.stroke()}
  if(t===1){g.globalCompositeOperation='multiply';const q=g.createLinearGradient(0,0,HW,HH);q.addColorStop(0,'#ffd0a8');q.addColorStop(1,'#c8a8d8');g.globalAlpha=.55;g.fillStyle=q;g.fillRect(0,0,HW,HH)}
  else if(t===2&&!C.night){g.globalCompositeOperation='multiply';g.globalAlpha=.55;g.fillStyle='#8a98cc';g.fillRect(0,0,HW,HH)}
  g.restore();g.save();g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.restore();return c;
};
getBg=function(){const k='bg'+save.opts.court+'_'+save.opts.cam+amb.city+amb.tod;if(!courtCache[k]){trimCache();courtCache[k]=buildBgHD(COURTS[save.opts.court])}return courtCache[k]};
getCourt=function(){const k=save.opts.court+'_'+save.opts.cam+'t'+amb.tod;if(!courtCache[k]){trimCache();courtCache[k]=buildCourtHD(COURTS[save.opts.court])}return courtCache[k]};
function trimCache(){const ks=Object.keys(courtCache);if(ks.length>7)for(const k of ks)delete courtCache[k]}
/* ---- marcas da bola e das freadas ---- */
const marks=[];
function addMark(x,y,k,a){marks.push({x,y,k,a,t:260});if(marks.length>26)marks.shift()}
function drawMarks(){if(!marks.length)return;hi(()=>{for(let i=marks.length-1;i>=0;i--){const m=marks[i];if(!paused&&--m.t<=0){marks.splice(i,1);continue}
  if(m.x<0||m.x>W||m.y<0||m.y>L)continue;const[x,y]=P2(m.x,m.y,0),al=Math.min(1,m.t/120),k=zs(m.y)/zs(L);
  if(m.k==='b'){ellH(x,y,3.6*k+1,1.8*k+.6,`rgba(250,240,208,${(.34*al).toFixed(2)})`);ellH(x,y,2*k+.6,1*k+.4,`rgba(8,16,60,${(.3*al).toFixed(2)})`)}
  else{cx.strokeStyle=`rgba(250,240,208,${(.2*al).toFixed(2)})`;cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+m.a[0]*9,y+m.a[1]*6);cx.stroke()}}})}
/* ---- vidro: tremor no impacto e reflexo ---- */
const wfx=[];
const wallPanel=(ax,u)=>{ /* polígono do painel atingido */
  const s=20,k=Math.floor(clamp(u,0,ax.n==='y'?99:199)/s)*s;
  return ax.n==='y'?[P2(k,ax.v,0),P2(k+s,ax.v,0),P2(k+s,ax.v,30),P2(k,ax.v,30)]:[P2(ax.v,k,0),P2(ax.v,k+s,0),P2(ax.v,k+s,30),P2(ax.v,k,30)]};
function addWallFx(){const y=b.y<=.5||b.y>=L-.5,ax=y?{n:'y',v:b.y<NET?0:L}:{n:'x',v:b.x<50?0:W},v=Math.min(1,Math.hypot(b.vx,b.vy)/2.2);wfx.push({ax,u:y?b.x:b.y,z:b.z,t:22,v});if(wfx.length>4)wfx.shift()}
const pathOf=pts=>{cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath()};
function drawGlassFx(){
  hi(()=>{
    /* reflexo dos atletas no vidro do fundo e nas laterais */
    if(CAM===CAMS[1]&&rigOn()&&perfLv<1){
      const refl=(poly,mir,al)=>{const Q=[];for(const p of P){const m=!p.hidden&&p._an&&p._an.c&&mir(p);if(m&&m[2]>.04)Q.push([p,m])}if(!Q.length)return;
        cx.save();pathOf(poly);cx.clip();cx.imageSmoothingEnabled=false;
        for(const[p,m]of Q){const[X,Y]=P2(m[0],m[1],0);cx.globalAlpha=al*m[2];cx.save();cx.translate(Math.round(X),Math.round(Y));cx.scale(m[3]?-1:1,1);cx.drawImage(p._an.c,-RGX,-RGY,RG,RG);cx.restore()}
        cx.restore()};
      refl([P2(0,0,0),P2(100,0,0),P2(100,0,30),P2(0,0,30)],p=>p.y<52?[p.x,-p.y*.8,1-p.y/60,0]:null,.3);
      for(const X of[0,100])for(const[y0,y1]of[[0,40],[160,200]])refl([P2(X,y0,0),P2(X,y1,0),P2(X,y1,30),P2(X,y0,30)],p=>{const d=Math.abs(p.x-X);return d<34&&p.y>y0-12&&p.y<y1+12?[X===0?-p.x*.7:200-p.x+(p.x-100)*-.0-(100-p.x)*.3,p.y,1-d/40,1]:null},.32);
      if(b.y<40&&!b.out&&b.z<30){const[X,Y]=P2(b.x,-b.y*.8,b.z);cx.fillStyle='rgba(223,255,58,.35)';cx.fillRect(Math.round(X)-2,Math.round(Y)-3,4,4)}
    }
    for(let i=wfx.length-1;i>=0;i--){const f=wfx[i];if(!paused)f.t--;if(f.t<=0){wfx.splice(i,1);continue}
      const a=f.t/22*f.v,w=Math.sin(f.t*2.4)*2*a,pl=wallPanel(f.ax,f.u);
      if(CAM===CAMS[1]){cx.fillStyle=`rgba(225,248,255,${(.3*a).toFixed(2)})`;pathOf(pl);cx.fill();
        cx.strokeStyle=`rgba(245,253,255,${(.75*a).toFixed(2)})`;cx.lineWidth=1;cx.save();cx.translate(f.ax.n==='y'?w:0,f.ax.n==='y'?w*.5:w);pathOf(pl);cx.stroke();cx.restore();
        cx.save();pathOf(pl);cx.clip();const c=f.ax.n==='y'?P2(f.u,f.ax.v,f.z):P2(f.ax.v,f.u,f.z);for(let k=0;k<3;k++){const r=(22-f.t)*2.6-k*9;if(r>1){cx.beginPath();cx.ellipse(c[0],c[1],f.ax.n==='y'?r:r*.35,r*.8,0,0,7);cx.stroke()}}cx.restore()}
      else{const p0=pl[0],p1=pl[1];cx.strokeStyle=`rgba(240,252,255,${(.9*a).toFixed(2)})`;cx.lineWidth=5;cx.beginPath();cx.moveTo(p0[0]+(f.ax.n==='x'?w+(f.ax.v?4:-4):0),p0[1]+(f.ax.n==='y'?w+(f.ax.v?3:-3):0));cx.lineTo(p1[0]+(f.ax.n==='x'?w+(f.ax.v?4:-4):0),p1[1]+(f.ax.n==='y'?w+(f.ax.v?3:-3):0));cx.stroke()}
    }
  });
}
const _onEvent=onEvent;
onEvent=function(e,v){
  if(e==='floor'&&v>.35&&!b.out)addMark(b.x,b.y,'b');
  if(e==='wall'&&v!=='fence'&&Math.hypot(b.vx,b.vy)>.35)addWallFx();
  /* víbora e bandeja bem treinadas morrem no vidro */
  if(e==='wall'&&v!=='fence'&&lastShot.die&&b.bounces===1&&b.lastTeam===0){const k=1-Math.min(.55,lastShot.die);b.vx*=k;b.vy*=k;if(b.vz>0)b.vz*=k;lastShot.die=0}
  return _onEvent(e,v);
};
const _worldArena=drawWorld;
drawWorld=function(){drawMarks();drawGlassFx();_worldArena()};
/* ---- câmera: acompanha a bola de leve, aproxima no remate e fecha no replay ---- */
let cmx=0,cmy=0,cmz=1,punch=0;
function camStep(){
  const rep=st==='replay',[bx,by]=proj(clamp(b.x,-5,105),clamp(b.y,-5,205),Math.min(b.z,40)),on=st==='play'||rep||st==='chase';
  punch*=.9;if(punch<.01)punch=0;
  const tz=rep?1.42:1;cmz+=(tz-cmz)*(rep?.05:.14);if(Math.abs(cmz-1)<.004&&!rep)cmz=1;
  cmx+=((on?(rep?bx:80+(bx-80)*.055):80)-cmx)*(rep?.07:.05);cmy+=((on?(rep?by:160+(by-160)*.03):160)-cmy)*(rep?.07:.05);
}
let camFr=-1;
function camBegin(){
  if(mode!=='game'){cmx=80;cmy=160;cmz=1;return false}
  if(!paused&&camFr!==frame){camStep();camFr=frame}
  const z=cmz+punch*.09;
  cx.save();
  if(z>1.003){const fx_=cmz>1.01?cmx:punchAt[0],fy_=cmz>1.01?cmy:punchAt[1],ox=clamp(80-fx_*z,CW-CW*z,0),oy=clamp(160-fy_*z,CH-CH*z,0);cx.translate(Math.round(ox*2)/2,Math.round(oy*2)/2);cx.scale(z,z)}
  else{const dx=-Math.round((cmx-80)*2)/2,dy=-Math.round((cmy-160)*2)/2;arenaEdges(dx,dy);cx.translate(dx,dy)}
  return true;
}
let punchAt=[80,160];
function camPunch(v){const[x,y]=proj(b.x,b.y,b.z);punchAt=[x,y];punch=Math.max(punch,v)}
