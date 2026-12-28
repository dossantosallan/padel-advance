/* ---------- atleta 3D em pixel art ----------
   Esqueleto com articulações (pernas e braços por cinemática inversa) desenhado pixel a pixel, com
   profundidade, luz em degraus e contorno. Nenhum quadro é guardado: cada pose sai do estado do jogador,
   no ângulo da câmera, e a raquete encontra a bola de verdade no contato.
   Eixos locais do atleta: r = direita, f = frente, z = cima (1 = 1 metro). Canhoto = espelho em r. */
const rigOn=()=>save.opts.spr===undefined||save.opts.spr===true;
let RG=104,RGX=52,RGY=82;                      /* tamanho do quadro e posição dos pés */
let rgZ=new Float32Array(RG*RG),rgM=new Uint8Array(RG*RG),rgL=new Uint8Array(RG*RG),rgG=new Uint8Array(RG*RG);
/* o quadro pode ser desenhado em 1x, 2x ou 3x: a escala vem do tamanho do canvas de destino */
const RGB_={1:{n:104,Z:rgZ,M:rgM,L:rgL,G:rgG}};
function rigSize(k){let b_=RGB_[k];if(!b_){const n=104*k,q=n*n;b_=RGB_[k]={n,Z:new Float32Array(q),M:new Uint8Array(q),L:new Uint8Array(q),G:new Uint8Array(q)}}RG=b_.n;RGX=52*k;RGY=82*k;rgZ=b_.Z;rgM=b_.M;rgL=b_.L;rgG=b_.G}
function rigRender(g,p,A,yaw,S,el,extra){const k=g.canvas&&g.canvas.width?Math.max(1,Math.round(g.canvas.width/104)):1;if(k===1)return rigRaw(g,p,A,yaw,S,el,extra);
  rigSize(k);try{rigRaw(g,p,A,yaw,S*k,el,extra);if(extra&&extra.rp)extra.rp=[extra.rp[0]/k,extra.rp[1]/k]}finally{rigSize(1)}}
const rigCv=k=>{const c=document.createElement('canvas');c.width=c.height=104*k;return c};
/* resolução fina: contorno de 2 pontos, linhas internas e escrita direta de 32 bits só na caixa ocupada */
const pk32=c=>(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0,rigIm={};
function resolveFine(g,cols,S){
  const n=RG,im=rigIm[n]||(rigIm[n]=g.createImageData(n,n)),o=im._u||(im._u=new Uint32Array(im.data.buffer)),M=rgM,G=rgG,Z=rgZ,d=S*.075,n2=2*n;
  let y0=n,y1=0,x0=n,x1=0;for(let y=0;y<n;y+=2)for(let x=0,r=y*n;x<n;x+=2)if(M[r+x]){if(y<y0)y0=y;if(y>y1)y1=y;if(x<x0)x0=x;if(x>x1)x1=x}
  y0=Math.max(2,y0-4);x0=Math.max(2,x0-4);y1=Math.min(n-3,y1+4);x1=Math.min(n-3,x1+4);o.fill(0);
  const C=cols.map(r=>r?r.map(pk32):null),K=cols.map(r=>r?pk32([r[5][0]*.4|0,r[5][1]*.36|0,r[5][2]*.52|0]):0);
  for(let y=y0;y<=y1;y++)for(let i=y*n+x0,e=y*n+x1;i<=e;i++){const m=M[i];
    if(!m){const q=M[i-1]||M[i+1]||M[i-n]||M[i+n]||M[i-2]||M[i+2]||M[i-n2]||M[i+n2]||M[i-n-1]||M[i-n+1]||M[i+n-1]||M[i+n+1];if(q)o[i]=K[q];continue}
    const gi=G[i],zl=Z[i]-d;let L_=rgL[i];
    if(G[i-1]!==gi&&M[i-1]&&Z[i-1]<zl||G[i+1]!==gi&&M[i+1]&&Z[i+1]<zl||G[i-n]!==gi&&M[i-n]&&Z[i-n]<zl||G[i+n]!==gi&&M[i+n]&&Z[i+n]<zl)L_=L_>2?L_-2:0;
    o[i]=C[m][L_]}
  g.putImageData(im,0,0);
}
const M_=['skin','shirt','shirt2','shorts','hair','shoe','rk','rkF','sock','band','eye','grip','sole','shirt3','shirt4','shortD','shoeD','hat','hat2','wr','lens','rkC'];
const MI={};M_.forEach((k,i)=>MI[k]=i+1);
/* pose = vetor: quadril(3) inclinação, tombo, giro | raquete(3) direção(3) | mão livre(3) | pé E(3) pé D(3) | salto */
const PZ=(o,base)=>{const a=base?base.slice():[0,0,.8,.2,0,0, .3,.46,1.12, -.05,.35,.95, .06,.42,1, -.25,0,0, .25,0,0, 0];
  if(o.hip){a[0]=o.hip[0];a[1]=o.hip[1];a[2]=o.hip[2]}if(o.pi!=null)a[3]=o.pi;if(o.ro!=null)a[4]=o.ro;if(o.tw!=null)a[5]=o.tw;
  if(o.H)for(let i=0;i<3;i++)a[6+i]=o.H[i];if(o.D)for(let i=0;i<3;i++)a[9+i]=o.D[i];if(o.lh)for(let i=0;i<3;i++)a[12+i]=o.lh[i];
  if(o.lf)for(let i=0;i<3;i++)a[15+i]=o.lf[i];if(o.rf)for(let i=0;i<3;i++)a[18+i]=o.rf[i];if(o.j!=null)a[21]=o.j;return a};
const READY=PZ({});
const fhF={lf:[-.2,.26,0],rf:[.27,-.2,0]},bhF={lf:[-.3,-.16,0],rf:[.14,.3,0]},ovF={lf:[-.17,.3,0],rf:[.2,-.28,0]};
/* cada golpe: [preparação, descida, contato, terminação] */
const K4=(a,d,c,e)=>[PZ(a),PZ(d),PZ(c),PZ(e)];
const SW3={
  drive_fh:K4({hip:[.05,-.06,.76],tw:1.25,pi:.12,H:[.62,-.38,1.32],D:[.25,-.45,.85],lh:[.12,.5,1.15],...fhF},{hip:[.03,0,.74],tw:.75,pi:.18,H:[.78,-.32,.78],D:[.55,-.8,-.1],lh:[-.05,.5,1.1],...fhF},{hip:[0,.1,.78],tw:.05,pi:.2,H:[.72,.42,.85],D:[.9,.35,.05],lh:[-.35,.3,1.1],...fhF},{hip:[-.03,.14,.84],tw:-.9,pi:.12,H:[-.38,.42,1.5],D:[-.55,.1,.75],lh:[-.38,.12,1],lf:[-.2,.26,0],rf:[.24,-.16,.04]}),
  drive_bh:K4({hip:[-.05,-.05,.76],tw:-1.3,pi:.14,H:[-.6,-.34,1.25],D:[-.3,-.5,.75],lh:[-.36,-.04,1.15],...bhF},{hip:[-.03,0,.74],tw:-.95,pi:.2,H:[-.75,-.28,.78],D:[-.65,-.7,-.1],lh:[-.4,.05,1.05],...bhF},{hip:[0,.1,.78],tw:-.3,pi:.2,H:[-.68,.44,.86],D:[-.85,.4,.05],lh:[-.42,-.2,1.05],...bhF},{hip:[.04,.12,.83],tw:.65,pi:.1,H:[.62,.42,1.48],D:[.5,.25,.8],lh:[-.45,-.25,1.05],...bhF}),
  volley_fh:K4({hip:[.02,0,.74],tw:.55,pi:.2,H:[.5,.12,1.38],D:[.25,-.05,.95],lh:[-.02,.48,1.2],lf:[-.26,.05,0],rf:[.26,-.05,0]},{hip:[.02,.04,.73],tw:.4,pi:.22,H:[.54,.22,1.34],D:[.35,.05,.9],lh:[-.1,.48,1.15],lf:[-.24,.14,0],rf:[.26,-.05,0]},{hip:[0,.12,.74],tw:.1,pi:.26,H:[.52,.58,1.15],D:[.5,.3,.8],lh:[-.3,.36,1.1],lf:[-.2,.3,0],rf:[.25,-.12,0]},{hip:[0,.14,.75],tw:-.1,pi:.26,H:[.3,.7,.98],D:[.4,.65,.5],lh:[-.32,.32,1.05],lf:[-.2,.3,0],rf:[.25,-.12,0]}),
  volley_bh:K4({hip:[-.02,0,.74],tw:-.65,pi:.2,H:[-.42,.1,1.36],D:[-.25,-.05,.95],lh:[-.3,.16,1.2],lf:[-.26,-.04,0],rf:[.24,.06,0]},{hip:[-.02,.04,.73],tw:-.5,pi:.22,H:[-.48,.2,1.32],D:[-.35,.05,.9],lh:[-.32,.18,1.15],lf:[-.26,-.04,0],rf:[.2,.16,0]},{hip:[0,.12,.74],tw:-.15,pi:.26,H:[-.46,.58,1.14],D:[-.5,.3,.8],lh:[-.42,.02,1.1],lf:[-.26,-.1,0],rf:[.16,.3,0]},{hip:[0,.14,.75],tw:.1,pi:.26,H:[-.2,.7,.98],D:[-.35,.65,.5],lh:[-.46,-.05,1.05],lf:[-.26,-.1,0],rf:[.16,.3,0]}),
  lob_fh:K4({hip:[.04,-.04,.7],tw:.95,pi:.24,H:[.6,-.3,.95],D:[.4,-.75,.3],lh:[.02,.48,1],...fhF},{hip:[.02,.02,.64],tw:.6,pi:.3,H:[.68,-.12,.5],D:[.55,-.6,-.5],lh:[-.1,.46,.95],...fhF},{hip:[0,.1,.7],tw:.1,pi:.24,H:[.62,.45,.62],D:[.8,.4,-.25],lh:[-.35,.3,1],...fhF},{hip:[0,.12,.9],tw:-.25,pi:0,H:[.22,.5,2],D:[-.05,.15,1],lh:[-.4,.15,1.1],...fhF}),
  lob_bh:K4({hip:[-.04,-.04,.7],tw:-1.05,pi:.24,H:[-.6,-.25,.95],D:[-.45,-.7,.3],lh:[-.36,.02,.95],...bhF},{hip:[-.02,.02,.64],tw:-.8,pi:.3,H:[-.68,-.1,.5],D:[-.6,-.55,-.5],lh:[-.4,.05,.85],...bhF},{hip:[0,.1,.7],tw:-.3,pi:.24,H:[-.6,.45,.62],D:[-.8,.4,-.25],lh:[-.42,-.12,.95],...bhF},{hip:[0,.12,.9],tw:.3,pi:0,H:[.05,.5,1.95],D:[.1,.15,1],lh:[-.45,-.15,1.1],...bhF}),
  drop_fh:K4({hip:[.03,-.02,.75],tw:.8,pi:.16,H:[.58,-.15,1.3],D:[.3,-.3,.9],lh:[.02,.5,1.12],...fhF},{hip:[.02,.04,.73],tw:.5,pi:.2,H:[.62,.05,1.15],D:[.45,-.1,.85],lh:[-.08,.48,1.1],...fhF},{hip:[0,.1,.74],tw:.1,pi:.24,H:[.55,.5,.9],D:[.75,.4,.35],lh:[-.3,.34,1.08],...fhF},{hip:[0,.13,.76],tw:-.05,pi:.22,H:[.3,.72,1],D:[.4,.75,.3],lh:[-.32,.3,1.05],...fhF}),
  drop_bh:K4({hip:[-.03,-.02,.75],tw:-.95,pi:.16,H:[-.55,-.12,1.28],D:[-.3,-.3,.9],lh:[-.34,.05,1.12],...bhF},{hip:[-.02,.04,.73],tw:-.7,pi:.2,H:[-.6,.06,1.12],D:[-.45,-.1,.85],lh:[-.38,.05,1.1],...bhF},{hip:[0,.1,.74],tw:-.25,pi:.24,H:[-.52,.5,.9],D:[-.75,.4,.35],lh:[-.42,-.1,1.08],...bhF},{hip:[0,.13,.76],tw:0,pi:.22,H:[-.22,.72,1],D:[-.3,.75,.3],lh:[-.45,-.12,1.05],...bhF}),
  smash:K4({hip:[.02,-.08,.76],tw:1.15,pi:-.16,H:[.3,-.5,1.72],D:[-.05,-.75,.35],lh:[-.02,.38,2],...ovF},{hip:[0,-.02,.8],tw:.7,pi:-.12,H:[.34,-.5,1.45],D:[.05,-.5,-.75],lh:[-.12,.42,1.8],j:.08,...ovF},{hip:[0,.04,.9],tw:.05,pi:.08,H:[.2,.24,2.3],D:[.02,.22,1],lh:[-.3,.3,1.2],j:.24,lf:[-.12,.05,.02],rf:[.18,-.3,.08]},{hip:[0,.16,.78],tw:-.8,pi:.5,H:[-.3,.58,.62],D:[-.35,.4,-.8],lh:[-.36,.05,1.05],j:0,lf:[-.18,.3,0],rf:[.2,-.3,.1]}),
  bandeja:K4({hip:[.04,-.06,.78],tw:1.3,pi:-.06,H:[.42,-.34,1.82],D:[.05,-.3,.95],lh:[.02,.42,1.95],...ovF},{hip:[.02,-.02,.78],tw:1,pi:-.04,H:[.5,-.24,1.82],D:[.2,-.25,.95],lh:[-.06,.44,1.75],...ovF},{hip:[0,.06,.8],tw:.45,pi:.04,H:[.5,.26,1.88],D:[.55,.2,.8],lh:[-.28,.34,1.3],...ovF},{hip:[0,.12,.78],tw:-.2,pi:.2,H:[.02,.72,1.12],D:[-.05,.95,.2],lh:[-.36,.2,1.1],...ovF}),
  vibora:K4({hip:[.05,-.06,.76],tw:1.45,pi:-.04,H:[.52,-.38,1.7],D:[.3,-.4,.85],lh:[.02,.44,1.85],...ovF},{hip:[.03,0,.75],tw:1.05,pi:0,H:[.72,-.22,1.7],D:[.65,-.4,.6],lh:[-.1,.44,1.6],...ovF},{hip:[0,.08,.78],tw:.3,pi:.1,ro:.12,H:[.72,.28,1.68],D:[.9,.2,.4],lh:[-.34,.3,1.2],...ovF},{hip:[-.02,.12,.76],tw:-1.1,pi:.26,H:[-.55,.35,1],D:[-.9,-.05,-.15],lh:[-.36,.05,1.05],...ovF}),
  rulo:K4({hip:[0,-.1,.74],tw:.95,pi:-.24,H:[.24,-.5,1.7],D:[-.1,-.8,.2],lh:[-.02,.34,2],...ovF},{hip:[0,-.04,.8],tw:.6,pi:-.2,H:[.3,-.45,1.4],D:[0,-.4,-.85],lh:[-.15,.38,1.8],j:.06,...ovF},{hip:[0,.02,.9],tw:.15,pi:-.06,H:[-.02,.12,2.28],D:[-.12,.1,1],lh:[-.34,.28,1.25],j:.2,lf:[-.12,.05,.02],rf:[.18,-.28,.08]},{hip:[0,.1,.8],tw:-.35,pi:.2,H:[.66,.38,1.35],D:[.9,.2,.1],lh:[-.36,.1,1.1],...ovF}),
  serve:K4({hip:[.02,-.04,.84],tw:1.05,pi:.12,H:[.56,-.45,1.15],D:[.3,-.75,.5],lh:[.3,.42,1.05],...fhF},{hip:[.02,.02,.8],tw:.7,pi:.18,H:[.7,-.35,.7],D:[.5,-.75,-.3],lh:[.05,.46,1],...fhF},{hip:[0,.1,.82],tw:.1,pi:.18,H:[.62,.4,.8],D:[.85,.35,-.1],lh:[-.3,.3,1.05],...fhF},{hip:[0,.16,.86],tw:-.6,pi:.12,H:[-.2,.58,1.55],D:[-.35,.35,.85],lh:[-.38,.1,1.05],lf:[-.2,.26,0],rf:[.22,-.1,.06]}),
};
SW3.bajada_fh=[SW3.vibora[0],SW3.vibora[1],PZ({hip:[0,.1,.82],tw:.1,pi:.12,H:[.65,.42,1.35],D:[.9,.3,.25],lh:[-.34,.3,1.1],...fhF}),PZ({hip:[0,.15,.76],tw:-1,pi:.34,H:[-.42,.5,.85],D:[-.7,.35,-.35],lh:[-.38,.05,1],...fhF})];
SW3.bajada_bh=SW3.drive_bh;
const rigKey=(t,h)=>SW3[t]?t:SW3[t+'_'+h]?t+'_'+h:t==='chiquita'?'drop_'+h:t==='contra'?'lob_'+h:'drive_'+h;
const v3=(a,b2,t)=>[a[0]+(b2[0]-a[0])*t,a[1]+(b2[1]-a[1])*t,a[2]+(b2[2]-a[2])*t];
const vn=a=>{const m=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/m,a[1]/m,a[2]/m]};
const vd=(a,b2)=>a[0]*b2[0]+a[1]*b2[1]+a[2]*b2[2];
const vx3=(a,b2)=>[a[1]*b2[2]-a[2]*b2[1],a[2]*b2[0]-a[0]*b2[2],a[0]*b2[1]-a[1]*b2[0]];
const va=(a,b2,k=1)=>[a[0]+b2[0]*k,a[1]+b2[1]*k,a[2]+b2[2]*k];
function ik(a,t,l1,l2,pole){
  let d=va(t,a,-1),m=Math.hypot(...d);const mx=(l1+l2)*.995;
  if(m>mx){t=va(a,d,mx/m);d=va(t,a,-1);m=mx}if(m<.05)m=.05;
  const u=vn(d),x=clamp((m*m+l1*l1-l2*l2)/(2*m),-l1,l1),h=Math.sqrt(Math.max(0,l1*l1-x*x)),pp=vn(va(pole,u,-vd(pole,u)));
  return[va(va(a,u,x),pp,h),t];
}
/* ---- rasterização ---- */
let rgS=27,rgC=.9,rgN=.4,rgYc=1,rgYs=0,rgMir=1;
const rgDir=v=>{const r=v[0]*rgMir,X=r*rgYc+v[1]*rgYs,Y=-r*rgYs+v[1]*rgYc;return[X,-(v[2]*rgC+Y*rgN),Y*rgC-v[2]*rgN]};
const rgPt=v=>{const d=rgDir(v);return[RGX+d[0]*rgS,RGY+d[1]*rgS,d[2]*rgS]};
const LG=vn([-.5,-.72,-.62]);
function rgPut(i,d,m,nx,ny,nd,g,bias){if(d>=rgZ[i])return;rgZ[i]=d;rgM[i]=m;rgG[i]=g;const k=nx*LG[0]+ny*LG[1]+nd*LG[2]+(bias||0);rgL[i]=k>.8?4:k>.42?3:k>.02?2:k>-.35?1:0}
/* cápsula com raio variável (membros) */
function rgCap(a,b2,ra,rb,m,g){
  const A=rgPt(a),B=rgPt(b2);ra*=rgS;rb*=rgS;const R0=Math.max(ra,rb)+1,dx=B[0]-A[0],dy=B[1]-A[1],dd=dx*dx+dy*dy;
  const x0=Math.max(0,Math.floor(Math.min(A[0],B[0])-R0)),x1=Math.min(RG-1,Math.ceil(Math.max(A[0],B[0])+R0)),y0=Math.max(0,Math.floor(Math.min(A[1],B[1])-R0)),y1=Math.min(RG-1,Math.ceil(Math.max(A[1],B[1])+R0));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5-A[0],py=y+.5-A[1],t=dd>.01?clamp((px*dx+py*dy)/dd,0,1):0,ex=px-dx*t,ey=py-dy*t,r=ra+(rb-ra)*t,q=r*r-ex*ex-ey*ey;
    if(q<0)continue;const h=Math.sqrt(q);rgPut(y*RG+x,A[2]+(B[2]-A[2])*t-h,m,ex/r,ey/r,-h/r,g)}
}
/* elipsoide orientado; fn(u,v,w) devolve o material (0 = vazio) a partir da posição local */
function rgEll3(c,ax,ay,az,rx,ry,rz,m,g,fn,bias){
  const C=rgPt(c),e=[rgDir(ax),rgDir(ay),rgDir(az)],rr=[rx*rgS,ry*rgS,rz*rgS];
  let a=0,b1=0,b3=0,c1=0,c2=0,c3=0;for(let i=0;i<3;i++){const k=1/(rr[i]*rr[i]),q=e[i];a+=q[2]*q[2]*k;b1+=q[0]*q[2]*k;b3+=q[1]*q[2]*k;c1+=q[0]*q[0]*k;c2+=q[1]*q[1]*k;c3+=q[0]*q[1]*k}
  const R0=Math.max(...rr)+1,x0=Math.max(0,Math.floor(C[0]-R0)),x1=Math.min(RG-1,Math.ceil(C[0]+R0)),y0=Math.max(0,Math.floor(C[1]-R0)),y1=Math.min(RG-1,Math.ceil(C[1]+R0));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5-C[0],py=y+.5-C[1],B=b1*px+b3*py,D=B*B-a*(c1*px*px+c2*py*py+2*c3*px*py-1);if(D<0)continue;
    const d=(-B-Math.sqrt(D))/a,u=(px*e[0][0]+py*e[0][1]+d*e[0][2])/rr[0],v=(px*e[1][0]+py*e[1][1]+d*e[1][2])/rr[1],w=(px*e[2][0]+py*e[2][1]+d*e[2][2])/rr[2];
    const mm=fn?fn(u,v,w):m;if(!mm)continue;
    let nx=0,ny=0,nz=0;const q=[u/rr[0],v/rr[1],w/rr[2]];for(let i=0;i<3;i++){nx+=q[i]*e[i][0];ny+=q[i]*e[i][1];nz+=q[i]*e[i][2]}const nm=Math.hypot(nx,ny,nz)||1;
    rgPut(y*RG+x,C[2]+d,mm,nx/nm,ny/nm,nz/nm,g,bias)}
}
const RAMPS={};
function rampOf(c){let r=RAMPS[c];if(r)return r;const a=hex(c),lum=(a[0]*.3+a[1]*.59+a[2]*.11)/255,sh=[34,22,70],hl=[255,248,222],mk=(t,k)=>a.map((v,i)=>Math.round(v+(t[i]-v)*k));
  return RAMPS[c]=[mk(sh,.62),mk(sh,.4),mk(sh,.2),a,mk(hl,lum>.8?.6:.3),mk(sh,.86)]}
const NOG={},GTM=[0,MI.shirt,MI.shirt2,MI.shirt3,MI.shirt4];
/* desenha a pose P_ (vetor) no canvas g do atleta; p.gear = itens vestidos (13j-items.js) */
function rigRaw(g,p,A,yaw,S,el,extra){
  rgZ.fill(1e9);rgM.fill(0);rgS=S;rgC=Math.cos(el);rgN=Math.sin(el);rgYc=Math.cos(yaw);rgYs=Math.sin(yaw);rgMir=p.lefty?-1:1;
  const j=A[21],hip=[A[0],A[1],A[2]+j],pi=A[3],ro=A[4],tw=A[5];
  const up=vn([Math.sin(ro),Math.sin(pi)*Math.cos(ro),Math.cos(pi)*Math.cos(ro)]);
  const fr=k=>{let r=[Math.cos(tw*k),-Math.sin(tw*k),0];r=vn(va(r,up,-vd(r,up)));return[r,vx3(up,r)]};
  const[hr0,hf0]=fr(.45),[sr,sf]=fr(1);
  const waist=va(hip,up,.1),chest=va(hip,up,.36),neck=va(hip,up,.52);
  const zc=a=>[a[0],a[1],a[2]+j];
  const GR=p.gear||NOG,gS=GR.sh,gF=GR.ft,gH=GR.hd,gW=GR.wr,gR=GR.rk;
  /* pernas */
  for(const s of[-1,1]){
    const o=s<0?15:18,ft=zc([A[o],A[o+1],A[o+2]+.07]),h0=va(hip,hr0,s*.095),[kn,an]=ik(h0,ft,.41,.41,[s*.18+hf0[0],hf0[1],.12]);
    const G=s<0?2:3,sh=v3(kn,an,gF&&gF.h||.62);
    rgCap(h0,kn,.1,.072,MI.skin,G);rgCap(kn,sh,.072,.062,MI.skin,G);rgCap(sh,an,.056,.045,MI.sock,G);
    rgCap(h0,v3(h0,kn,.62),.128,.118,gS&&gS.t===3&&s>0?MI.shortD:MI.shorts,G);
    if(gS){if(gS.t===1){const w=[hr0[0]*s*.05,hr0[1]*s*.05,hr0[2]*s*.05];rgCap(va(h0,w),va(v3(h0,kn,.62),w),.1,.09,MI.shortD,G)}else if(gS.t===2)rgCap(v3(h0,kn,.56),v3(h0,kn,.64),.128,.124,MI.shortD,G)}
    if(gW&&gW.t===5)rgCap(v3(h0,kn,.92),v3(kn,sh,.16),.086,.084,MI.wr,G);
    const lift=Math.min(.09,A[o+2]*.5),toe=va(an,[hf0[0]*.15+s*.02,hf0[1]*.15,-.035-lift]),heel=va(an,[-hf0[0]*.05,-hf0[1]*.05,-.03]);
    rgCap(heel,toe,.066,.056,MI.shoe,G+4);if(gF){rgCap(va(heel,[0,0,-.03]),va(toe,[0,0,-.03]),.062,.052,MI.shoeD,G+4);rgCap(va(an,[0,0,.015]),va(heel,[0,0,.01]),.054,.068,MI.shoeD,G+4)}
  }
  /* tronco */
  const pat=p.pat||0,GP=GPAT[pat],patF=GP?null:(u,v)=>pat===1?((((u*3+9)|0)%2)?MI.shirt:MI.shirt2):pat===2?(Math.abs(u+v*.9)<.28?MI.shirt2:MI.shirt):pat===3?(v>.45?MI.shirt2:MI.shirt):MI.shirt;
  rgEll3(va(hip,up,.0),hr0,up,hf0,.178,.13,.14,MI.shorts,1);
  if(GP){const f=GP.f;rgEll3(waist,hr0,up,hf0,.172,.2,.13,0,1,(u,v)=>GTM[f(u,.08+.4*v)]);rgEll3(chest,sr,up,sf,.225,.24,.15,0,1,(u,v)=>GTM[f(u,.6+.48*v)])}
  else{rgEll3(waist,hr0,up,hf0,.172,.2,.13,0,1,pat?patF:()=>MI.shirt);
  rgEll3(chest,sr,up,sf,.225,.24,.15,0,1,(u,v,w)=>w<-.35&&!pat&&v>.15&&v<.32&&Math.abs(u)<.5?MI.shirt2:patF(u,v))}
  /* cabeça */
  const hd=va(va(neck,up,.185),sf,.02),hy=extra&&extra.head||0,hR=vn([Math.cos(hy),-Math.sin(hy),0]),hp=pi*.35,hU=vn([0,Math.sin(hp),Math.cos(hp)]),hF=vx3(hU,hR);
  rgCap(neck,hd,.06,.06,MI.skin,1);
  const hs=p.hs||'short',acc=gH||gW&&p.acc===3?0:p.acc||0,bandC=p.band&&!gH||acc===1;
  rgEll3(hd,hR,hU,hF,.158,.182,.168,0,8,(u,v,w)=>{
    if(w>.55&&v>-.2&&v<.16&&Math.abs(Math.abs(u)-.4)<.17)return MI.eye;
    return MI.skin});
  if(hs!=='bald')rgEll3(va(hd,hU,.018),hR,hU,hF,.176,.19,.184,0,8,(u,v,w)=>(v>.42||(w<-.05&&v>(hs==='short'?-.45:-.75))||(Math.abs(u)>.86&&v>-.02&&w<.25))?MI.hair:0);
  if(hs==='long'){rgEll3(va(va(hd,hU,-.13),hF,-.07),hR,hU,hF,.15,.16,.09,MI.hair,8)}
  if(hs==='tail'){const w=extra&&extra.sway||0,t0=va(va(hd,hU,.03),hF,-.16),t1=va(va(t0,hF,-.1),[w,0,-.2]);rgCap(t0,t1,.06,.03,MI.hair,8)}
  if(bandC||acc===2)rgEll3(va(hd,hU,.02),hR,hU,hF,.182,.195,.19,0,8,(u,v)=>v>.22&&v<.5?MI.band:0);
  if(acc===2)rgEll3(va(va(hd,hU,.075),hF,.19),hR,hU,hF,.15,.026,.13,MI.band,8);
  if(gH){const t=gH.t,hc=va(hd,hU,.02);
    if(t===1||t===2)rgEll3(hc,hR,hU,hF,.182,.195,.19,0,8,(u,v)=>v>.2&&v<.52?MI.hat:0);
    if(t===2)rgEll3(va(va(hd,hU,.075),hF,.19),hR,hU,hF,.155,.028,.14,MI.hat2,8);
    if(t===3||t===4){rgEll3(va(hd,hU,.045),hR,hU,hF,.188,.2,.196,0,8,(u,v,w)=>v>.1?((t===3?w:-w)>.72&&Math.abs(u)<.36&&v>.3?MI.hat2:MI.hat):0);rgEll3(va(va(hd,hU,.07),hF,t===3?.21:-.2),hR,hU,hF,.15,.028,.14,MI.hat2,8)}
    if(t===5){rgEll3(va(hd,hU,.03),hR,hU,hF,.186,.196,.194,0,8,(u,v,w)=>v>.18?((Math.floor(u*2.6+8)+Math.floor(w*2.6+8)+Math.floor(v*3))%5===0?MI.hat2:MI.hat):0);const w=extra&&extra.sway||0,k=va(va(hd,hU,.05),hF,-.19);rgCap(k,va(k,[w,-.03,-.19]),.045,.03,MI.hat,8)}
    if(t===6)rgEll3(hc,hR,hU,hF,.2,.2,.206,0,8,(u,v,w)=>v>.2&&v<.66&&!(w>.8&&Math.abs(u)<.16)?((Math.floor(Math.atan2(u,w)*4+20)+(v>.43?1:0))%3===0?MI.hat2:MI.hat):0);
    if(t===7)rgEll3(hc,hR,hU,hF,.186,.197,.194,0,8,(u,v)=>v>.16&&v<.62?(v>.47||v<.3?MI.hat2:MI.hat):0);
    if(t===8){rgEll3(va(hd,hU,.045),hR,hU,hF,.186,.205,.194,0,8,(u,v)=>v>.36?MI.hat:v>.1?MI.hat2:0);rgEll3(va(hd,hU,.065),hR,hU,hF,.27,.034,.27,MI.hat,8)}}
  if(gW&&gW.t===2)rgEll3(hd,hR,hU,hF,.172,.19,.186,0,8,(u,v,w)=>v>-.2&&v<.2?(w>.38?MI.lens:v>-.04&&v<.14?MI.wr:0):0);
  /* braços e raquete */
  const D=vn([A[9],A[10],A[11]]),Hc=zc([A[6],A[7],A[8]]),sR=va(va(chest,up,.13),sr,.225),sL=va(va(chest,up,.13),sr,-.225);
  let hand=va(Hc,D,-.36);const[eR,hR2]=ik(sR,hand,.27,.27,va([.55,-.45,-.75],sf,-.3));hand=hR2;
  const[eL,hL]=ik(sL,zc([A[12],A[13],A[14]]),.27,.27,va([-.55,-.35,-.75],sf,-.3));
  const arm=(s,e,h,G)=>{const lf=G===9,m=gW&&(gW.t===4||gW.t===3&&!lf)?MI.wr:MI.skin;rgCap(s,e,.068,.057,m,G);rgCap(e,m===MI.wr?v3(e,h,.86):h,.056,.047,m,G);rgCap(s,v3(s,e,.55),.082,.076,GP?GTM[lf?GP.l:GP.r]:pat===3?MI.shirt2:MI.shirt,G);if(GP&&GP.cf)rgCap(v3(s,e,.5),v3(s,e,.6),.083,.081,GTM[GP.cf],G);rgCap(h,h,.055,.055,MI.skin,G);
    if(gW&&gW.t===1)rgCap(v3(e,h,.62),v3(e,h,.88),.063,.061,MI.wr,G)};
  arm(sL,eL,hL,9);arm(sR,eR,hand,10);
  if(acc===3||p.gear&&p.punho)rgCap(v3(eR,hand,.75),v3(eR,hand,.9),.056,.056,MI.band,10);
  const rc=va(hand,D,.36);let nn=va(sf,D,-vd(sf,D));if(Math.hypot(...nn)<.2)nn=va([0,0,1],D,-D[2]);nn=vn(nn);const rs=vx3(D,nn);
  rgCap(va(hand,D,-.05),va(hand,D,.17),.026,.026,MI.grip,11);
  if(extra)extra.rp=rgPt(rc);
  if(gR){const[rx,ry,ins]=GSHAPE[gR.s||0],fc=GFACE[gR.p||0];
    rgEll3(rc,rs,D,nn,rx,ry,.036,0,11,(u,v)=>{if(ins){if(!ins(u,v))return 0;if(u*u+v*v>.74||!ins(u*1.26,(v-.12)*1.26+.12))return MI.rkF}else if(u*u+v*v>.64)return MI.rkF;return fc&&fc(u,v)?MI.rkC:MI.rk},.12)}
  else rgEll3(rc,rs,D,nn,.18,.22,.036,0,11,(u,v)=>{const q=u*u+v*v;if(q>.62)return MI.rkF;const a=Math.round((u+1)*4.2),c=Math.round((v+1)*5);return q<.5&&(a+c)%2===0&&a%2===0?MI.rkF:MI.rk},.12);
  /* cores */
  /* a paleta só é refeita quando alguma cor muda */
  const rk=p.rktC||'#23233a',pk=p._pk;let cols=p._pc;
  if(!pk||pk[0]!==p.gear||pk[1]!==p.skin||pk[2]!==p.shirt||pk[3]!==p.shirt2||pk[4]!==p.shorts||pk[5]!==p.hair||pk[6]!==p.shoe||pk[7]!==rk||pk[8]!==p.band||pk[9]!==p.acc||pk[10]!==p.accC||pk[11]!==p.shirt3||pk[12]!==p.shirt4||pk[13]!==p.punho){
    p._pk=[p.gear,p.skin,p.shirt,p.shirt2,p.shorts,p.hair,p.shoe,rk,p.band,p.acc,p.accC,p.shirt3,p.shirt4,p.punho];
    cols=p._pc=[null,p.skin||'#f2c18d',p.shirt,p.shirt2||p.shirt,p.shorts||'#1b1b2a',p.hair||'#3b2416',p.shoe||'#f0f0f4',rk,gR?gR.e:shd(rk,rk==='#23233a'||rk==='#1c1c2a'?.35:-.35),gF&&gF.k||'#ffffff',p.gear&&p.punho||p.band||(acc?p.accC:'#ffffff')||'#ffffff','#1b1222','#2a2a34','#8a90a0',p.shirt3||p.shirt2||p.shirt,p.shirt4||p.shirt2||p.shirt].concat(p.gear?[gS?gS.d:null,gF?gF.d:null,gH?gH.c:null,gH?gH.d||gH.c:null,gW?(gW.t===2?gW.d:gW.c):null,gW?gW.c:null,gR?gR.d:null]:[]).map(c=>c?rampOf(c.length===7?c:'#888888'):null);}
  if(RG>104){resolveFine(g,cols,S);return}
  const im=g.createImageData(RG,RG),o=im.data;
  for(let y=0;y<RG;y++)for(let x=0;x<RG;x++){const i=y*RG+x,m=rgM[i],k=i*4;
    if(!m){ /* contorno */
      let n=0;if(x>0&&rgM[i-1])n=rgM[i-1];else if(x<RG-1&&rgM[i+1])n=rgM[i+1];else if(y>0&&rgM[i-RG])n=rgM[i-RG];else if(y<RG-1&&rgM[i+RG])n=rgM[i+RG];
      if(n){const c=cols[n][5];o[k]=c[0]*.45;o[k+1]=c[1]*.4;o[k+2]=c[2]*.55;o[k+3]=255}continue}
    let L_=rgL[i];const z=rgZ[i];
    /* linha interna onde uma parte passa na frente da outra */
    const gi=rgG[i],zl=z-S*.075;
    if(x>0&&rgG[i-1]!==gi&&rgM[i-1]&&rgZ[i-1]<zl||x<RG-1&&rgG[i+1]!==gi&&rgM[i+1]&&rgZ[i+1]<zl||y>0&&rgG[i-RG]!==gi&&rgM[i-RG]&&rgZ[i-RG]<zl||y<RG-1&&rgG[i+RG]!==gi&&rgM[i+RG]&&rgZ[i+RG]<zl)L_=L_>2?L_-2:0;
    const c=cols[m][L_];o[k]=c[0];o[k+1]=c[1];o[k+2]=c[2];o[k+3]=255}
  g.putImageData(im,0,0);
}
/* ---- animação: transforma o estado do jogo em pose ---- */
const lerpA=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t);
const wrapA=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
/* posição da bola no referencial do atleta (metros) */
function relBall(p,yaw,bx,by,bz){const X=(bx-p.x)/10,Y=(p.y-by)/10,c=Math.cos(yaw),s=Math.sin(yaw);return[(X*c-Y*s)*(p.lefty?-1:1),X*s+Y*c,bz/10]}
function legsRun(A,mr,mf,ph,k){
  const lat=Math.abs(mr)>Math.abs(mf)*1.4,s=Math.sin(ph),c=Math.cos(ph);A=A.slice();
  if(lat){const d=Math.sign(mr);A[15]=-.22+.2*k*Math.sin(ph)*d;A[18]=.22+.2*k*Math.sin(ph+2.1)*d;A[16]=.02;A[19]=-.02;A[17]=.13*k*Math.max(0,Math.cos(ph));A[20]=.13*k*Math.max(0,Math.cos(ph+2.1));A[2]=.77+.035*Math.abs(c);A[4]+=.1*d*k}
  else{const st_=.4*k;A[15]=-.09+mr*s*st_;A[16]=mf*s*st_;A[17]=.3*k*Math.max(0,c);A[18]=.09-mr*s*st_;A[19]=-mf*s*st_;A[20]=.3*k*Math.max(0,-c);A[2]=.8+.05*Math.abs(s)}
  return A;
}
const an0=p=>p._an||(p._an={A:READY.slice(),yaw:p.team?Math.PI:0,ph:0,sw:null,f:-99,lx:p.x,ly:p.y,ls:0,br:0,c:null,g:null,key:0});
function rigStep(p,n){
  const a=an0(p),base=p.team?Math.PI:0,live=mode==='game'||mode==='title'||mode==='setup'||mode==='result'||mode==='champion';
  /* velocidade visual (vale também no replay e na comemoração) */
  let vx=(p.x-a.lx)/n,vy=(p.y-a.ly)/n;a.lx=p.x;a.ly=p.y;if(Math.hypot(vx,vy)>4)vx=vy=0;
  if(p.moving&&!live){vx=0;vy=p.team?.8:-.8}
  const sp=Math.hypot(vx,vy);
  if(a.sp>.55&&sp<a.sp*.55&&p.swing===0){a.br=9;if(mode==='game'&&st==='play')addMark(p.x,p.y,'s',[Math.sign(vx)*Math.min(1,Math.abs(vx)),Math.sign(vy)*Math.min(1,Math.abs(vy))])}a.sp=sp;if(a.br>0)a.br-=n;
  /* novo golpe? */
  if(p.swing>a.ls+1){a.sw={t:0,type:p.stype,h:p.hand||'fh',rel:p.hitAt?relBall(p,a.yaw,...p.hitAt):null,whiff:!p.hitAt};p.hitAt=null}
  a.ls=p.swing;if(a.sw&&(a.sw.t+=n)>24)a.sw=null;
  let T=READY.slice(),k=.42,yawT=base,ky=.3;
  const over=b.z>15,ang=wrapA(Math.atan2(b.x-p.x,p.y-b.y)-base);
  const mvA=sp>.12?wrapA(Math.atan2(vx,-vy)-base):0,run=clamp(sp/.95,0,1);
  a.ph+=sp*n*.36*(run>0?1:0);
  const idle=Math.sin(frame*.12+p.homeX)*.012;
  if(p.dive>0){
    const d=p.diveDir||1,t=clamp((40-p.dive)/9,0,1),e=p.dive<14?p.dive/14:1;yawT=base+(p.team?-1:1)*d*1.35;ky=.6;
    T=PZ({hip:[0,.25*t,.8-.55*t*e],pi:.4+1*t*e,H:[.1,1.25,.35+.4*(1-e)],D:[.05,1,.12],lh:[-.25,.8,.12+.3*(1-e)],lf:[-.12,-.55*t*e,.12*e],rf:[.12,-.7*t*e,.18*e]});k=.6;
  }else if(a.sw){
    const s=a.sw,K_=SW3[rigKey(s.type,s.h)],C=K_[2].slice(),fast=OVER.includes(s.type)?1:1.1;
    if(s.type==='contra')yawT=base+Math.PI;else yawT=base+clamp(ang,-.35,.35)*.4;
    if(s.rel&&s.type!=='contra'){const r=s.rel,ov=OVER.includes(s.type);C[6]=clamp(r[0],ov?-.35:-1.15,ov?.85:1.15);if(!ov){const d=s.h==='bh'?-1:1;if(C[6]*d<.32)C[6]=.32*d}C[7]=clamp(r[1],-.1,.85);C[8]=clamp(r[2],.25,ov?2.45:1.75);
      const far=Math.max(0,Math.abs(C[6])-.7);if(far>0){const d=Math.sign(C[6]);C[0]+=d*far*.75;C[2]-=far*.3;C[4]=d*far*.5;if(d>0)C[18]+=far*1.25;else C[15]-=far*1.25}if(!ov&&C[8]<.6){C[2]-=.1;C[3]+=.12}}
    const t=s.t*fast,F=K_[3].slice(),lun=v3([C[0],0,0],[0,0,0],0)[0];F[0]=lerp(F[0],C[0],.6);F[15]=lerp(F[15],C[15],.7);F[18]=lerp(F[18],C[18],.7);
    T=t<=2.5?C:t<11?lerpA(C,F,Math.sin(clamp((t-2.5)/7,0,1)*Math.PI/2)):t<17?F:lerpA(F,READY,(t-17)/7);k=t<=2.5?.95:.7;
    if(sp>.45&&t>8)T=legsRun(T,0,1,a.ph,run*.8);
  }else if((p.charging||p.tossing)&&st==='serve'||p.tossing){
    T=SW3.serve[0].slice();yawT=base;if(p.tossing){T[12]=.3;T[14]=clamp(b.z/10,.5,1.2)}
  }else if((p.charging||p.prepT>0||p.rel>0)&&canHit(p)){
    /* armado: preparação do golpe que vem; nos últimos quadros, a raquete já desce */
    const hi_=p.prepOver!=null&&!isHuman(p)?p.prepOver:(over||p.expZ>16),h=p.hand||'fh',ty=hi_?(p.ctype==='b'||p.intent==='bandeja'?'bandeja':'smash'):p.ctype==='b'||p.intent==='lob'?'lob':p.rgVol?'volley':'drive';
    const K_=SW3[rigKey(ty,h)],d=p.rel>0?1-p.rel/REL_T:p.prepT>0&&p.prepT<6?1-p.prepT/6:0;
    T=lerpA(K_[0],K_[1],clamp(d*1.3,0,1));yawT=base+clamp(ang,-.7,.7)*.45;k=d>0?.75:.36;
    if(sp>.2){const c=Math.cos(yawT),s=Math.sin(yawT),m=sp||1,X=vx/m,Y=-vy/m;T=legsRun(T,(X*c-Y*s)*(p.lefty?-1:1),X*s+Y*c,a.ph,Math.max(.45,run))}
  }else if(st==='point'&&p.hfUp){T=PZ({hip:[0,0,.9],pi:0,H:[.3,.2,1.25],D:[.2,.1,-.9],lh:[-.05,.42,1.95],lf:[-.14,0,0],rf:[.14,0,0]});yawT=base+(p.hfDir||1)*(p.team?-1:1)*1.3;
  }else if(sp>.14){
    /* corrida: o corpo vira para onde vai; de lado, passo lateral; para trás, meio de lado */
    const am=Math.abs(mvA);yawT=base+(am<1.05?mvA*.85*run:am<2.1?mvA*(st==='play'&&run<.8?.12:.5):Math.sign(mvA||1)*(run>.7?1.25:.25));
    const c=Math.cos(yawT),s=Math.sin(yawT),X=vx/sp,Y=-vy/sp,mr=(X*c-Y*s)*(p.lefty?-1:1),mf=X*s+Y*c,sn=Math.sin(a.ph);
    T=legsRun(PZ({pi:.16+.22*run*Math.max(.2,mf),ro:0,tw:sn*.22*run,H:[.38,.36-.2*sn*run,1.08],D:[.1,.45,.85],lh:[-.34,.2+.32*sn*run,1.05]}),mr,mf,a.ph,Math.max(.4,run));k=.6;
  }else if(p.split>0){const u=1-p.split/8;T[21]=Math.sin(u*Math.PI)*.13;T[15]=-.3;T[18]=.3;T[2]=u>.6?.7:.8;k=.7;yawT=base+clamp(ang,-.6,.6)*.4;
  }else if(a.br>0){T[15]=-.36;T[18]=.36;T[2]=.69;T[3]=.05;T[8]=1.2;k=.5;yawT=base+clamp(ang,-.6,.6)*.4;
  }else if(st==='point'&&p.mood>0&&!demo){const u=(frame+p.homeX)%26/26;T=PZ({hip:[0,0,.88],pi:-.05,H:[.42,.15,2.05],D:[.1,.1,1],lh:[-.38,.12,1.95],lf:[-.17,0,0],rf:[.17,0,0],j:Math.max(0,Math.sin(u*Math.PI*2))*.2});
  }else if(st==='point'&&p.mood===-2&&!demo){const u=Math.sin(frame*.45)*.12;T=PZ({hip:[0,0,.88],pi:.1,H:[.22+u,.45,1.45],D:[0,.1,1],lh:[-.08-u,.45,1.28],lf:[-.16,0,0],rf:[.16,0,0]});
  }else if(st==='point'&&p.mood<0&&!demo){T=PZ({hip:[0,0,.86],pi:.42,H:[.3,.2,.5],D:[.05,.25,-1],lh:[-.2,.1,.75],lf:[-.15,0,0],rf:[.16,0,0]});a.sad=1;
  }else{T[2]+=idle*2;T[8]+=idle;if(st!=='play'){T[2]=.85+idle;T[3]=.1;T[15]=-.18;T[18]=.18}yawT=base+clamp(ang,-.8,.8)*.45}
  a.A=lerpA(a.A,T,1-Math.pow(1-k,n/2));
  a.yaw+=wrapA(yawT-a.yaw)*(1-Math.pow(1-ky,n/2));
  a.head=clamp(wrapA(ang+base-a.yaw),-1,1)*(p.lefty?-1:1)*(p.mood<0&&st==='point'?0:.7);
  a.sway=clamp(-vx*.12,-.12,.12)+Math.sin(a.ph*2)*.04*run;
}
const rigEl=()=>CAM===CAMS[1]?.3:.5;
const _spr2=drawSpriteHD;
drawSpriteHD=function(p,X,Y){
  if(!rigOn())return _spr2(p,X,Y);
  if(p.demo3d||sprFit){ /* miniatura do menu */
    if(silH)return Y-40;const g=rigThumb(p);cx.imageSmoothingEnabled=false;cx.drawImage(g,Math.round(X-RGX),Math.round(Y-RGY),RG,RG);return Y-40}
  const a=an0(p);
  const rk_=perfLv>=2?1:2;if(!a.g||a.k!==rk_){a.k=rk_;a.c=rigCv(rk_);a.g=a.c.getContext('2d');a.first=0}
  if(silH)return Y-46;
  const n=a.f<0||frame<a.f?2:frame-a.f;
  if(n>=2||a.first!==1){rigStep(p,Math.min(n,6));a.f=frame;a.first=1;
    const S=29.5*(spriteK()/2.9)*(.9+.15*p.y/L);rigRender(a.g,p,a.A,Math.round(a.yaw/(Math.PI/18))*Math.PI/18,S,rigEl(),a);a.S=S;
    const fx=p.gear&&p.gear.rk&&p.gear.rk.fx;if(fx){if(!a.tr)a.tr=[];if(a.sw&&a.sw.t<13)a.tr.unshift([X-RGX+a.rp[0],Y-RGY+a.rp[1]]);else a.tr.pop();if(a.tr.length>5)a.tr.pop()}}
  if(p.gear&&p.gear.rk&&p.gear.rk.fx)rigTrail(a.tr,p.gear.rk.fx);
  cx.imageSmoothingEnabled=false;cx.drawImage(a.c,Math.round(X)-RGX,Math.round(Y)-RGY,RG,RG);
  return Math.round(Y-(a.A[2]+.86+a.A[21])*a.S*Math.cos(rigEl()));
};
/* rastro discreto das raquetes lendárias */
function rigTrail(tr,col){if(!tr||tr.length<2)return;cx.fillStyle=col;for(let i=0;i<tr.length-1;i++){const A=tr[i],B=tr[i+1],n=Math.min(12,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/3));cx.globalAlpha=.42*(1-i/tr.length);for(let k=0;k<n;k++){const t=k/n,z=i<2?3:2;cx.fillRect(Math.round(A[0]+(B[0]-A[0])*t),Math.round(A[1]+(B[1]-A[1])*t),z,z)}}cx.globalAlpha=1}
const rgTh={};
function rigThumb(p){
  const f=p.moving?Math.floor((p.anim||0)/2)%16:0,key=[p.team,f,p.moving,p.shirt,p.shirt2,p.pat,p.shorts,p.hair,p.skin,p.hs,p.acc,p.accC,p.shoe,p.rktC,p.lefty,p.band,p.shirt3,p.shirt4,p.punho,p.gear?p.gear.key:''].join('|');
  if(rgTh[key])return rgTh[key];if(Object.keys(rgTh).length>120)for(const k in rgTh)delete rgTh[k];
  const c=rigCv(2),g=c.getContext('2d');
  let A=PZ({hip:[0,0,.87],pi:.05,H:[.36,.32,1.12],D:[.12,.2,1],lh:[-.32,.12,.9],lf:[-.16,0,0],rf:[.16,.04,0]}),yaw=(p.team?Math.PI:0)+.35;
  if(p.moving){const ph=f/16*Math.PI*2;A=legsRun(PZ({pi:.25,tw:Math.sin(ph)*.2,H:[.38,.36-.2*Math.sin(ph),1.08],D:[.1,.45,.85],lh:[-.34,.2+.32*Math.sin(ph),1.05]}),0,1,ph,.9)}
  rigRender(g,p,A,yaw,24,.25,null);return rgTh[key]=c;
}
