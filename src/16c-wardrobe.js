/* ---------- guarda-roupa, revelação e prêmio em jogo (usa 13j-items.js e o kit de 16b-ui.js) ---------- */
/* ícone do item em grade 22x22; as estampas usam a mesma função da camisa do atleta. mode: 0 normal, 1 silhueta */
const IC=22;
function itemCells(it){
  const g=new Array(IC*IC).fill(null),a=it.a,q=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<IC&&j<IC)g[j*IC+i]=c};
  if(it.s==='top'){const m34=[a.e||(a.p===4?mixh(a.c,a.d,.34):a.d),mixh(a.c,a.d,.67)],C=[null,a.c,a.d,...m34],G=GPAT[a.p];
    for(let y=2;y<20;y++)for(let x=1;x<21;x++){const body=x>=5&&x<=16,X=(x-10.5)/6;let c;
      if(body){if(y<4&&Math.abs(X)<.4)continue;c=C[G.f(clamp(X,-1,1),1-(y-2)/17.5)]}
      else{const d=x<5?5-x:x-16;if(y<2+d||y>7+d*.9)continue;c=C[y>5.6+d*.9&&G.cf?G.cf:x<5?G.l:G.r]}
      g[y*IC+x]=x>=15?shd(c,-.22):x<=6&&body?shd(c,.14):c}}
  else if(it.s==='sh'){q(4,4,14,8,a.c);q(3,8,7,10,a.c);q(12,8,7,10,a.t===3?a.d:a.c);q(4,4,14,2,shd(a.c,-.25));q(8,9,2,9,shd(a.c,-.18));if(a.t===1){q(3,8,3,10,a.d);q(16,8,3,10,a.d)}if(a.t===2){q(3,15,7,3,a.d);q(12,15,7,3,a.d)}if(a.t===3)q(12,6,6,4,a.d)}
  else if(it.s==='ft'){const k=a.k||'#ffffff',hi_=a.h&&a.h<.3?1:5;q(5,hi_,6,14-hi_,k);q(9,hi_,2,14-hi_,shd(k,-.2));q(4,11,9,6,a.c);q(12,13,6,4,a.c);q(17,14,2,3,a.c);q(4,11,3,5,a.d);q(12,12,2,3,shd(a.c,-.25));q(3,17,17,2,a.d);q(9,12,3,1,'#ffffff')}
  else if(it.s==='hd'){const t=a.t,d=a.d||a.c;
    if(t===1||t===7){for(let x=2;x<20;x++){const y=8+Math.round(2.5*Math.cos((x-10.5)/9*1.5));q(x,y,1,6,a.c);if(t===7){q(x,y,1,2,d);q(x,y+4,1,2,d)}}q(2,8,2,6,shd(a.c,-.3))}
    else if(t===6){for(let k=0;k<9;k++){const an=.5+k*.27,s=Math.round(8*Math.cos(an)),y=17-Math.round(12*Math.sin(an));for(const m of[-1,1]){const x=10+m*Math.abs(s);q(x-1,y-1,3,3,k%3===1?d:k%2?shd(a.c,-.2):a.c)}}q(9,17,4,2,d)}
    else if(t===5){for(let y=4;y<12;y++){const w=Math.round(8*Math.sqrt(1-((12-y)/8.5)**2));for(let x=-w;x<=w;x++)g[y*IC+10+x]=(x*2+y*3+40)%7===0?d:a.c}q(17,10,3,3,a.c);q(18,12,2,6,a.c);q(15,12,2,5,shd(a.c,-.25))}
    else if(t===8){q(6,5,10,8,a.c);q(7,4,8,1,a.c);q(6,10,10,3,d);q(2,13,18,3,a.c);q(3,16,16,1,shd(a.c,-.3))}
    else{const f=t===4;if(t!==2){for(let y=4;y<13;y++){const w=Math.round(7*Math.sqrt(1-((13-y)/9.5)**2));q(9-w,y,w*2,1,y<6?shd(a.c,.15):a.c)}if(!f)q(11,7,4,4,d)}else q(3,9,14,4,a.c);
      if(f){q(12,12,9,2,d);q(5,10,5,3,shd(a.c,-.35))}else{q(8,13,12,3,d);q(9,16,10,1,shd(d,-.3))}}}
  else if(it.s==='wr'){const t=a.t,sk='#e0a878';
    if(t===2){const f=a.d||a.c;q(1,8,20,2,f);q(2,9,8,6,f);q(12,9,8,6,f);q(3,10,6,4,a.c);q(13,10,6,4,a.c);q(4,10,2,2,'#ffffff');q(14,10,2,2,'#ffffff')}
    else if(t===1){for(const x of[2,12]){q(x,7,8,9,a.c);q(x,7,8,2,shd(a.c,.25));q(x+6,9,2,7,shd(a.c,-.25))}}
    else if(t===5){q(7,1,8,6,sk);q(6,7,10,8,a.c);q(9,9,4,4,shd(a.c,.35));q(8,15,6,6,sk)}
    else for(const x of t===4?[2,13]:[8]){q(x,2,6,15,a.c);q(x+4,2,2,15,shd(a.c,-.25));q(x,8,6,1,a.d||shd(a.c,.3));q(x+1,17,4,3,sk)}}
  else{const[rx,ry,ins]=GSHAPE[a.s||0],fc=GFACE[a.p||0];
    for(let y=0;y<15;y++)for(let x=2;x<20;x++){const u=(x-10.5)/7.4*(.19/rx),v=-(y-7.2)/7.6*(.22/ry)*1.02,r=u*u+v*v;if(r>1||ins&&!ins(u,v))continue;const ed=ins?!ins(u*1.26,(v-.12)*1.26+.12)||r>.74:r>.66;
      g[y*IC+x]=ed?a.e:fc&&fc(u,v)?a.d:a.c;if(!ed&&r<.3&&(x+y)%2===0&&x%2===0)g[y*IC+x]=shd(g[y*IC+x],-.4)}
    q(9,14,4,2,a.e);q(10,15,2,6,'#2a2a34');q(10,20,2,1,a.d)}
  return g;
}
function itemIcon(it,x,y,s=2,lock){
  const n=(IC+2)*s;cx.drawImage(uCache('it'+it.id+s+(lock?'L':''),n,n,()=>{const g=itemCells(it),on=(i,j)=>i>=0&&j>=0&&i<IC&&j<IC&&g[j*IC+i];
    for(let j=-1;j<=IC;j++)for(let i=-1;i<=IC;i++){const c=on(i,j);if(c)Rh((i+1)*s,(j+1)*s,s,s,lock?'#2c356e':c);else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))Rh((i+1)*s,(j+1)*s,s,s,lock?'#46529c':'#05071a')}}),Math.round(x),Math.round(y))}
function lockIcon(x,y){Rh(x+2,y,6,2,'#8a92c8');Rh(x+1,y+1,2,4,'#8a92c8');Rh(x+7,y+1,2,4,'#8a92c8');Rh(x,y+4,10,7,'#8a92c8');Rh(x+4,y+6,2,3,'#12163a')}
function fichaIcon(x,y){ellH(x+6,y+6,6,6,'#7a4a00');ellH(x+6,y+6,5,5,ACC);ellH(x+6,y+6,3,3,'#c8901c');Rh(x+4,y+2,3,1,'#fff6c0')}
/* atleta grande: um único canvas, redesenhado a cada 3 quadros */
const FG={};
function bigAthlete(look,S,yaw,pose){
  if(!FG.c){FG.c=rigCv(3);FG.g=FG.c.getContext('2d')}
  const k=(look.gear?look.gear.key:'')+look.shirt+look.shorts+pose+S+yaw.toFixed(3);
  if(FG.k!==k){FG.k=k;const br=Math.sin(yaw*6)*.008;
    const A=pose==='win'?PZ({hip:[0,0,.88],pi:-.05,H:[.42,.15,1.95],D:[.1,.1,1],lh:[-.38,.12,1.85],lf:[-.17,0,0],rf:[.17,0,0]}):PZ({hip:[0,0,.87+br],pi:.05,H:[.4,.3,1.1+br],D:[.2,.2,1],lh:[-.34,.1,.88],lf:[-.17,.02,0],rf:[.17,-.02,0]});
    rigRender(FG.g,look,A,yaw,S,.2,null)}
  return FG.c;
}
const slowYaw=()=>Math.PI+Math.floor(frame/3)*Math.PI/72;
const duoLook=team=>{const pa=car&&PL_(car.partner),l=meLook(team,{...save.me,eq:null});Object.assign(l,{acc:0,shoe:null,rktC:null,band:'#ffd23f',lefty:false});if(pa)Object.assign(l,{hs:pa.hs,hair:pa.hair,skin:typeof pa.skin==='number'?SKINS[pa.skin]:pa.skin});return dress(l,duoOn(save.me)?gearOf(save.me,DUOS):null)};
function duoSprite(team){return uCache('duo'+team+(car?car.partner+PL_(car.partner).n:'')+JSON.stringify(save.me),48,52,()=>{const g=cx;spriteHDTo(g,duoLook(team),24,46)})}
/* ---------- guarda-roupa ---------- */
let wdTab=0,wdPg=0,wdSel=null,wdRet='career',wdArm=null;
const WPP=12;
function openWard(ret){itemsEnsure();mode='cward';wdRet=ret||'career';wdPg=0;wdArm=null;wdSel=(save.me.eq||{})[SLOTS[wdTab]?SLOTS[wdTab][0]:'top']||null;uiFocus=null}
function wardBack(){uiFocus=null;wdArm=null;if(wdRet==='create'){mode='create';cpage=1;cur=5}else{mode='career';carTab=1}}
function wardInput(){if(uiTap())return;if(uiInput())return;if(back()){if(wdArm)wdArm=null;else wardBack()}}
function wardTab(i){wdTab=i;wdPg=0;wdArm=null;wdSel=i<6?(save.me.eq||{})[SLOTS[i][0]]||null:null}
function drawWard(){hi(()=>{const I=itemsEnsure(),me=save.me,eq=me.eq||{};uiBegin();uiBg();subHeader('shirt','GUARDA-ROUPA',ownCount()+'/'+ITEMS.length);
  if(uiFocus&&uiFocus.startsWith('w_')){const id=uiFocus.slice(2);if(id!==wdSel){wdSel=id;wdArm=null}}
  const shop=wdTab===6,slot=shop?null:SLOTS[wdTab][0],it=ITM[wdSel];
  /* atleta */
  uPanel(6,46,152,192,'#1c2660','#3a4488');cx.drawImage(uCache('wdbg',148,186,()=>{gradRaw(148,186,'#2a3a86','#10163c',8);for(let x=6;x<148;x+=24){Rh(x,0,1,150,'rgba(255,255,255,.05)');Rh(x+1,0,1,150,'rgba(0,0,0,.2)')}Rh(0,150,148,36,'#3a2a4a');Rh(0,150,148,1,'#6a5a8a');ellH(74,166,52,13,'#2a1e38');ellH(74,164,48,11,'#5a4a7a');ellH(74,163,42,9,'#4a3c68')}),8,49);
  cx.imageSmoothingEnabled=false;cx.drawImage(bigAthlete(meLook(1),40,slowYaw(),'idle'),45,0,222,270,8,49,148,180);
  /* painel do item */
  uPanel(162,46,152,192,'#1a2254',it?RAR[it.r][1]:'#3a4488');const tx=170;
  if(it){const own=owns(it.id),on=eq[it.s]===it.id;let y=54;wrap(it.n,17).slice(0,2).forEach(l=>{uT(l,tx,y,own?WHITE:MUT);y+=12});y+=2;
    uT(RAR[it.r][0],tx,y,RAR[it.r][1]);y+=16;
    if(it.s==='top'){uT(GPAT[it.a.p].n,tx,y,MUT);y+=14}else if(it.s==='rk'){uT(['GOTA','REDONDA','DIAMANTE'][it.a.s||0],tx,y,MUT);y+=14}
    if(it.b)traitTxt(it.b).forEach(l=>{uT(l,tx,y,l[0]==='+'?GRN:RED);y+=12});
    if(it.o.k){const s=setPieces(it.o.k);y+=4;uT(KITS[it.o.k],tx,y,BLU);uT(s.on+'/'+s.all.length+' VESTIDO',tx,y+12,s.on===s.all.length?GRN:MUT);y+=28}
    if(own)uT(on?'EM USO':'SEU',tx,204,GRN);
    else{y=Math.max(y+4,148);uT('BLOQUEADO',tx,y,ACC);wrap(itemWhere(it),17).slice(0,3).forEach((l,i)=>uT(l,tx,y+14+i*12,WHITE))}
  }else{const L=shop?['TROQUE FICHAS POR','PECAS DOS KITS.','','ITEM REPETIDO EM','TORNEIO VIRA','FICHAS.','','A VITRINE MUDA A','CADA 4 SEMANAS.']:['TOQUE NUM ITEM','PARA VESTIR.','','GANHE ITENS SENDO','CAMPEAO. O PREMIO','APARECE ANTES DO','TORNEIO.','','KIT COMPLETO:','+3 FELICIDADE'];L.forEach((l,i)=>uT((i&&L[i-1]&&!/[.:]$/.test(L[i-1])?CONT:'')+l,tx,56+i*13,i>7&&!shop?'#ff9ac8':WHITE))}
  fichaIcon(tx,217);uT(I.tk+(I.tk===1?' FICHA':' FICHAS'),tx+18,220,ACC);
  /* ações */
  const any=Object.keys(eq).length,f1=uiHit('bas',6,244,152,22,()=>{unequip();wdSel=null});uBtn(6,244,152,22,'TUDO BASICO',any?'#2b3470':'#1c2248',f1);
  const f2=uiHit('duo',162,244,152,22,()=>{me.duo=duoOn(me)?0:1;store()});uBtn(162,244,152,22,duoOn(me)?'DUPLA: IGUAL':'DUPLA: BASICO','#2b3470',f2);
  /* abas */
  const rep=['ch1','ch2','ch3','ms4','gi5','ms5'];
  for(let i=0;i<7;i++){const x=6+i*44,on=wdTab===i,f=uiHit('wt'+i,x,272,42,32,()=>wardTab(i));uPanel(x,272,42,32,on?'#2b3a86':'#141a40',on?ACC:'#3a4488');cx.globalAlpha=on?1:.6;if(i<6)itemIcon(ITM[rep[i]],x+9,276,1);else fichaIcon(x+15,282);cx.globalAlpha=1;
    if(i<6&&ITEMS.some(q=>q.s===SLOTS[i][0]&&I.own[q.id]===1))Rh(x+34,275,5,5,RED);if(f)uFocus(x,272,42,32)}
  if(shop)drawShop(I);else{
    const L=ITEMS.filter(q=>q.s===slot),all=[null,...L],pn=Math.ceil(all.length/WPP);
    uT(SLOTS[wdTab][1],8,310,ACC);uT(L.filter(q=>I.own[q.id]).length+' DE '+L.length,312,310,MUT,'right');
    all.slice(wdPg*WPP,wdPg*WPP+WPP).forEach((q,i)=>{const x=6+(i%4)*78,y=322+Math.floor(i/4)*73,id='w_'+(q?q.id:'basico');
      const own=!q||I.own[q.id],on=q?eq[slot]===q.id:!eq[slot],f=uiHit(id,x,y,74,69,()=>{wdSel=q?q.id:null;if(!q)unequip(slot);else if(!own)sfx.fault();else if(on)unequip(slot);else equip(q.id)});
      uPanel(x,y,74,69,on?'#1c4a3a':own?'#22307a':'#10143a',on?GRN:q?(own?RAR[q.r][1]:'#2c356e'):'#3a4488');
      if(q){itemIcon(q,x+13,y+4,2,!own);if(!own)lockIcon(x+58,y+6);uT(on?'EM USO':RAR[q.r][0],x+37,y+56,on?GRN:own?RAR[q.r][1]:'#5a66a8','center');if(own===1)Rh(x+66,y+4,5,5,RED)}
      else{uIcon('shirt',x+21,y+12,2);uT('BASICO',x+37,y+56,on?GRN:WHITE,'center')}
      if(f)uFocus(x,y,74,69)});
    if(pn>1){const f=uiHit('pg',6,546,150,24,()=>{wdPg=(wdPg+1)%pn});uBtn(6,546,150,24,'PAGINA '+(wdPg+1)+'/'+pn+' >','#2b3470',f)}
    else uT('TOQUE DE NOVO TIRA',8,554,MUT)}
  const f3=uiHit('cri',162,546,152,24,()=>{createRet='career';mode='create';cpage=0;cur=1});uBtn(162,546,152,24,'ROSTO E CABELO','#2b3470',f3);
  uVignette();uiEnd()})}
function drawShop(I){
  const L=shopList();uT('VITRINE',8,310,ACC);uT('NOVA EM '+(4-car.week%4)+' SEM.',312,310,MUT,'right');
  if(!L.length)uT('VOCE JA TEM TODOS OS KITS!',160,400,GRN,'center');
  L.forEach((q,i)=>{const y=322+i*55,own=owns(q.id),pr=SHOPV[q.r],ok=I.tk>=pr,arm=wdArm===q.id,f=uiHit('w_'+q.id,6,y,308,51,()=>{wdSel=q.id;if(own){equip(q.id);return}if(!ok){sfx.fault();return}if(arm){wdArm=null;if(shopBuy(q.id)){equip(q.id);sfx.fanfare()}}else wdArm=q.id});
    uPanel(6,y,308,51,own?'#1c4a3a':'#1a2254',own?GRN:RAR[q.r][1]);itemIcon(q,12,y+2,2);uT(q.n,68,y+9,WHITE);uT(own?((save.me.eq||{})[q.s]===q.id?'EM USO':'SEU'):arm?'TOQUE DE NOVO':RAR[q.r][0],68,y+30,own?GRN:arm?ACC:RAR[q.r][1]);
    if(!own){fichaIcon(256,y+26);uT(String(pr),304,y+29,ok?ACC:RED,'right')}if(f)uFocus(6,y,308,51)});
}
/* ---------- revelação ---------- */
let rv=null;
function openReveal(){const I=car.items;rv={...I.q[0],t:0,ret:mode,cur};mode='cprize';uiFocus=null;sfx.ui()}
function revealNext(eqp){
  const I=car.items;if(eqp)equip(rv.id);I.q.shift();store();uiFocus=null;
  if(I.q.length){const r=rv;rv={...I.q[0],t:0,ret:r.ret,cur:r.cur};sfx.ui()}else{mode=rv.ret;cur=rv.cur;rv=null}
}
const RVT=48;
function revealInput(){
  if(!rv){mode='career';return}
  rv.t++;if(rv.t===RVT){if(rv.d)sfx.game();else sfx.fanfare()}
  if(rv.t<RVT){if(tapQ||prs(menu,'a')||prs(menu,'b')||prs(menu,'start')){tapQ=null;rv.t=RVT-1}return}
  if(uiTap()||uiInput())return;if(back())revealNext(false);
}
function drawReveal(){hi(()=>{uiBegin();if(!rv){uiEnd();return}const it=ITM[rv.id],col=RAR[it.r][1],on=rv.t>=RVT,dup=!!rv.d;
  cx.drawImage(uCache('rvbg'+it.r,320,576,()=>{gradRaw(320,576,shd(col,-.72),'#070a1e',9);for(let i=0;i<14;i++){const a=i/14*Math.PI*2,b2=a+.17;gPoly(cx,[[160,250],[160+Math.cos(a)*420,250+Math.sin(a)*420],[160+Math.cos(b2)*420,250+Math.sin(b2)*420]],shd(col,-.62))}ellH(160,250,128,128,shd(col,-.66));ellH(160,250,112,112,shd(col,-.56))}),0,0);
  uT(dup?'ITEM REPETIDO':'NOVO ITEM!',160,24,dup?WHITE:ACC,'center',16);uT(rv.w||'',160,50,MUT,'center');
  if(dup){if(on){itemIcon(it,88,180,6)}else itemIcon(it,88,180,6,true)}
  else{const g=meLook(1,{...save.me,eq:{...(save.me.eq||{}),[it.s]:it.id}});
    ellH(160,374,64,14,'rgba(0,0,0,.4)');cx.imageSmoothingEnabled=false;
    const c=bigAthlete(g,38,slowYaw(),'win'),dst=()=>cx.drawImage(c,0,0,312,288,4,124,312,288);
    if(on)dst();else{cx.drawImage(uCache('rvs'+rv.id+(rv.t>>2),312,288,()=>{cx.drawImage(c,0,0,312,288,0,0,312,288);cx.globalCompositeOperation='source-in';cx.fillStyle='#05071a';cx.fillRect(0,0,312,288);cx.globalCompositeOperation='source-over'}),4,124);if(rv.t===RVT-1)for(const k in UIC)if(k.startsWith('rvs'))delete UIC[k]}
    if(on&&rv.t<RVT+10){cx.globalAlpha=(RVT+10-rv.t)/10;Rh(0,0,320,576,'#ffffff');cx.globalAlpha=1}
    if(on)for(let i=0;i<26;i++){const x=(i*73+Math.sin(rv.t*.05+i)*10)%320,y=(i*97+rv.t*(1+i%3*.4))%430;Rh(x,y,3,i%2?3:5,[ACC,col,WHITE,'#ff7ab0'][i%4])}}
  if(!on){uT('...',160,440,MUT,'center',16);uiEnd();return}
  uPanel(20,402,280,86,'#141a40',col);if(!dup)itemIcon(it,28,416,2);const tx=dup?160:188;
  const nl=wrap(it.n,dup?30:24);uT(nl[0],tx,412,WHITE,'center');uT(RAR[it.r][0]+'  '+SLOTS.find(s=>s[0]===it.s)[1],tx,428,col,'center');
  if(dup){fichaIcon(108,446);uT('+'+rv.d+(rv.d>1?' FICHAS':' FICHA'),128,448,ACC);uT('TROQUE NA VITRINE DO GUARDA-ROUPA',160,468,MUT,'center')}
  else{if(it.b)uT(traitTxt(it.b).map(s=>s.replace('VELOCIDADE','VELOC.').replace('PRECISAO','PREC.').replace('POR CIMA','CIMA')).join(' '),tx,444,GRN,'center');else uT(it.s==='top'?'ESTAMPA '+GPAT[it.a.p].n:'SO VISUAL',tx,444,MUT,'center');
    if(it.o.k){const L=kitOf(it.o.k);uT(KITS[it.o.k]+' '+L.filter(q=>owns(q.id)).length+'/'+L.length,tx,462,BLU,'center')}else uT('COLECAO '+ownCount()+'/'+ITEMS.length,tx,462,BLU,'center')}
  if(dup){const f=uiHit('rvc',60,500,200,36,()=>revealNext(false));uBtn(60,500,200,36,'CONTINUAR',ACC,f)}
  else{const f=uiHit('rve',20,500,150,36,()=>revealNext(true)),g=uiHit('rvg',178,500,122,36,()=>revealNext(false));uBtn(20,500,150,36,'EQUIPAR',ACC,f);uBtn(178,500,122,36,'GUARDAR','#2b3470',g)}
  uVignette();uiEnd()})}
/* ---------- prêmio em jogo: cartão discreto na semana e tela de detalhe ---------- */
function prizeNow(){const W=weekInfo();return prizeFor(W.code,W.city)}
const _drawTabWeek=drawTabWeek;drawTabWeek=function(){
  _drawTabWeek();const z=prizeNow();if(!z)return;
  const L=[z.id,z.city].filter(Boolean),w=L.length*32+8,x=284-w,f=uiHit('pz',x,112,w,46,()=>{mode='cpz';uiFocus=null});
  Rh(x,112,w,46,'rgba(5,7,26,.82)');Rh(x,112,w,1,RAR[ITM[z.city||z.id].r][1]);uT(L.length>1?'PREMIOS':'ITEM',x+w/2,116,MUT,'center');
  L.forEach((id,i)=>{const own=owns(id);if(own)cx.globalAlpha=.45;itemIcon(ITM[id],x+8+i*32,129,1);cx.globalAlpha=1;Rh(x+8+i*32,154,24,2,RAR[ITM[id].r][1])});if(f)uFocus(x,112,w,46)
};
function prizeInput(){if(uiTap())return;if(uiInput())return;if(back()){mode='career';uiFocus=null}}
function drawPrize(){hi(()=>{uiBegin();uiBg();const W=weekInfo(),z=prizeNow();subHeader('trophy','PREMIO EM JOGO');
  uT(W.city,160,54,WHITE,'center',16);uT(W.cat.n,160,78,W.cat.col,'center');if(!z){uiEnd();return}
  const cards=[['CAMPEAO LEVA',z.id],...(z.city?[['SO NESTA CIDADE',z.city]]:[])];
  cards.forEach(([l,id],i)=>{const it=ITM[id],y=98+i*132,own=owns(id);uPanel(10,y,300,122,'#1a2254',RAR[it.r][1]);Rh(18,y+10,102,102,'#0b0f2a');itemIcon(it,21,y+13,4);
    uT(l,130,y+12,ACC);wrap(it.n,21).slice(0,2).forEach((s,j)=>uT(s,130,y+32+j*13,WHITE));uT(RAR[it.r][0],130,y+62,RAR[it.r][1]);
    if(own)uT('REPETIDO: +'+DUPV[it.r]+(DUPV[it.r]>1?' FICHAS':' FICHA'),130,y+80,MUT);else if(it.b)uT(traitTxt(it.b)[0],130,y+80,GRN);else uT(SLOTS.find(s=>s[0]===it.s)[1],130,y+80,MUT);
    if(it.o.k){const K=kitOf(it.o.k);uT(KITS[it.o.k]+' '+K.filter(q=>owns(q.id)).length+'/'+K.length,130,y+98,BLU)}});
  const y=z.city?372:250,c=CATS[W.code].nat&&CITYITEM[W.city];uPanel(10,y,300,130,'#141a40','#3a4488');
  [['VICE:',Math.round(VICE*100)+'% DE CHANCE DO ITEM,'],['','SENAO, 1 FICHA.'],['FINAL SIMULADA:','SEM ITEM DA'],['','CIDADE; EPICO E LENDARIO'],['','VIRAM FICHAS.']].forEach(([a,s],i)=>{const yy=y+14+i*16+(i>1?8:0);if(a)uT(a,20,yy,ACC);uT((a?'':CONT)+s,a?28+a.length*6.4:20,yy,WHITE)});
  if(!z.city&&c)uT('ITEM DA CIDADE: JA E SEU',20,y+110,GRN);
  const f=uiHit('pzok',60,528,200,34,()=>{mode='career';uiFocus=null});uBtn(60,528,200,34,'VOLTAR',ACC,f);
  uVignette();uiEnd()})}
/* antes do jogo e no fim do torneio */
const _drawCTour=drawCTour;drawCTour=function(){_drawCTour();const t=car.tour,z=t&&t.pz;if(!z)return;const r=RAR[ITM[z.id].r];txt(t.cur.length===2?'JOGUE: VALE ITEM':'ITEM '+r[0],80,270,r[1],'center')};
const _drawCDone=drawCDone;drawCDone=function(){_drawCDone();const t=car.tour;if(t&&t.champ===-1){cx.imageSmoothingEnabled=false;cx.drawImage(meSprite(1),12,28);cx.drawImage(duoSprite(1),100,28)}};
const _renderInner=renderInner;renderInner=function(){if(mode==='cward')drawWard();else if(mode==='cprize')drawReveal();else if(mode==='cpz')drawPrize();else _renderInner()};
