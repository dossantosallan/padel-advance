/* ---------- itens ganhos em torneios ----------
   Roupas são só estética; raquete ganha tem um traço de soma zero, por cima da raquete comprada.
   Posse: car.items (own, tk = fichas, q = fila de revelação, got = chaves de grantItem, shop = vitrine).
   Vestido: save.me.eq {slot:id} e save.me.duo, para acompanhar o visual do atleta em todo lugar.
   No atleta, tudo vira um campo só: p.gear (null = visual básico), com p.gear.key para o cache. */
const RAR=[['COMUM','#c8d0ff'],['RARO','#5fb4ff'],['EPICO','#d08aff'],['LENDARIO','#ffb52e']];
const SLOTS=[['top','CAMISA'],['sh','SHORTS'],['ft','TENIS'],['hd','CABECA'],['wr','ACESSORIO'],['rk','RAQUETE']];
/* Estampas 4+: f(x,h) devolve a cor 1 a 4. x = -1..1 (lado a lado), h = 0..1 (barra ao ombro).
   Quem joga vê as costas do próprio atleta: toda estampa vale na frente e atrás.
   l e r = manga esquerda e direita; cf = punho da manga. */
const GPAT={
  4:{n:'DEGRADE',f:(x,h)=>h>.74?1:h>.52?3:h>.3?4:2,l:1,r:1},
  5:{n:'FAIXA NO PEITO',f:(x,h)=>h>.44&&h<.72?2:h>.36&&h<=.44?3:1,l:1,r:1},
  6:{n:'MEIO A MEIO',f:x=>x<0?1:2,l:1,r:2},
  7:{n:'RAIO',f:(x,h)=>{const c=h>.56?(h-.56)*1.3-.1:h>.42?0:(h-.42)*1.3+.14;return Math.abs(x-c)<(h>.42&&h<=.56?.52:.27)?2:1},l:1,r:1,cf:2},
  8:{n:'PIXELS',f:(x,h)=>{const i=Math.floor(x*3.2+9),j=Math.floor(h*6.5+2),q=(i*37+j*61+i*j*11)%16/16;return q>h*1.35?(q>.72?3:2):1},l:1,r:1},
  9:{n:'XADREZ',f:(x,h)=>(Math.floor(x*2.2+8)+Math.floor(h*4.4+4))&1?2:1,l:2,r:1},
  10:{n:'GOLA',f:(x,h)=>h>.84&&Math.abs(x)<.62||h<.12||Math.abs(x)<.12&&h>.5?2:1,l:1,r:1,cf:2},
  11:{n:'MANGAS',f:(x,h)=>h>.5&&Math.abs(x)>.95-(h-.5)*.7?2:1,l:2,r:2},
  12:{n:'ONDAS',f:(x,h)=>{const w=.09*Math.sin(x*4.6);return h<.2+w?3:h<.38+w?2:h<.5+w?1:h<.64+w?2:1},l:1,r:1,cf:2},
  13:{n:'SERRA',f:(x,h)=>{const m=Math.max(.72-.95*Math.abs(x+.3),.52-.95*Math.abs(x-.5));return h<m-.16?2:h<m?3:1},l:1,r:1},
  14:{n:'PONTE',f:(x,h)=>{const v=.36+.42*Math.abs(x);return Math.abs(h-v)<.1?2:h<v?3:1},l:1,r:1,cf:2},
  15:{n:'QUARTOS',f:(x,h)=>(x<0)!==(h<.48)?1:2,l:2,r:1},
  16:{n:'LOSANGO',f:(x,h)=>{const d=Math.abs(x)/.85+Math.abs(h-.48)/.4;return d<.42?3:d<1?2:1},l:1,r:1,cf:2},
  17:{n:'SOL',f:(x,h)=>{const d=Math.hypot(x*.225,h*.5-.27);return d<.085?3:d<.135?2:1},l:1,r:1},
  18:{n:'FAIXA CENTRAL',f:x=>Math.abs(x)<.26?2:Math.abs(x)<.42?3:1,l:1,r:1,cf:2},
  19:{n:'ARGOLAS',f:(x,h)=>Math.floor(h*4.4+.3)&1?2:1,l:2,r:2},
  20:{n:'ARAUCARIA',f:(x,h)=>{const a=Math.abs(x);return h>.52&&h<.76&&a<.2+(h-.52)*2.2||h>.4&&h<.5&&a<.34||h<.6&&a<.13?2:1},l:1,r:1,cf:2},
  21:{n:'DIAGONAL',f:(x,h)=>{const d=Math.abs(h-.48-x*.36);return d<.1?2:d<.19?3:1},l:1,r:1,cf:2},
  22:{n:'TIJOLOS',f:(x,h)=>{const r=h*5.2,j=Math.floor(r),c=x*1.7+9+(j&1)*.5;return r-j<.24||c-Math.floor(c)<.2?2:(j*3+Math.floor(c)*5)%4===0?3:1},l:1,r:1,cf:2},
};
const GBIG=new Set([1,4,6,8,9,12,15,19]);   /* estampas em que a segunda cor pesa tanto quanto a primeira */
/* desenho da face da raquete: true = segunda cor */
const GFACE=[null,(u,v)=>v>u*.6,(u,v)=>u*u+v*v<.2,(u,v)=>Math.abs(u)<.2||Math.abs(v)<.16,(u,v)=>Math.abs(u-(v>0?.18:-.18)-v*.25)<.24,(u,v)=>v<-.1,(u,v)=>Math.abs(Math.abs(u)-v*.8-.1)<.2];
/* formato: 0 gota, 1 redonda, 2 diamante. Raios e máscara (true = dentro) */
const GSHAPE=[[.18,.22,null],[.208,.208,null],[.215,.245,(u,v)=>Math.abs(u)*.98+Math.abs(v-.12)*.95<1.02]];
/* ---- catálogo ---- */
const ITEMS=[],ITM={};
/* id, slot, raridade, nome, origem {c:cidade}|{k:kit}|{g:chave}, aparência, traço da raquete */
const IT_=(id,s,r,n,o,a,b)=>{const it={id,s,r,n,o,a,b:b||null};ITEMS.push(it);ITM[id]=it};
const KITS={ch:'KIT ESTREIA',op:'KIT ABERTO',ms:'KIT MESTRE',mf:'KIT FINALISTA',gi:'KIT GIRA',el:'KIT ELITE',ma:'KIT MAJOR'};
const KITW={ch:'CAMPEAO DE CHALLENGER',op:'CAMPEAO DE OPEN',ms:'CAMPEAO DE MASTER',mf:'CAMPEAO DO MASTER FINALS',gi:'CAMPEAO NA GIRA EUROPEIA',el:'CAMPEAO DE P1 NA EUROPA',ma:'CAMPEAO DE MAJOR OU FINALS'};
/* cidades do circuito nacional */
const TP=(p,c,d,e)=>({p,c,d,e});
IT_('joinville','top',1,'CAMISA DAS FLORES',{c:'JOINVILLE'},TP(8,'#6a4ac0','#ff7ab0','#ffe0f0'));
IT_('livramento','top',1,'CAMISA FRONTEIRA',{c:'LIVRAMENTO'},TP(6,'#1f9a8a','#ffcf5a'));
IT_('erechim','top',2,'CAMISA ARAUCARIA',{c:'ERECHIM'},TP(20,'#e8dcb8','#1f5a34'));
IT_('passofundo','hd',1,'LENCO DO PLANALTO',{c:'PASSO FUNDO'},{t:5,c:'#d8322e',d:'#ffffff'});
IT_('curitiba','top',1,'CAMISA ESTUFA',{c:'CURITIBA'},TP(9,'#bfe8f0','#3aa06a'));
IT_('quarai','ft',1,'TENIS DO PAMPA',{c:'QUARAI'},{c:'#9a5a2c',d:'#f0dcb0',k:'#5a8a3a',h:.35});
IT_('camaqua','rk',1,'RAQUETE ARROZAL',{c:'CAMAQUA'},{s:1,c:'#e8d070',d:'#4f9a3a',e:'#2f5a2a',p:5},{pre:2,for:-2});
IT_('pelotas','hd',1,'VISEIRA DO DOCE',{c:'PELOTAS'},{t:2,c:'#ff9ac0',d:'#fff0d8'});
IT_('portoalegre','top',2,'CAMISA POR DO SOL',{c:'PORTO ALEGRE'},TP(4,'#ffb52e','#5a2a8a'));
IT_('sorriso','sh',1,'SHORTS DA SAFRA',{c:'SORRISO'},{t:1,c:'#e8b820',d:'#2f7a34'});
IT_('saopaulo','top',2,'CAMISA CONCRETO',{c:'SAO PAULO'},TP(8,'#d8dce4','#4a5060','#ff8a3d'));
IT_('floripa','top',2,'CAMISA DA PONTE',{c:'FLORIPA'},TP(14,'#ff8a5a','#fff0d8','#1a6a9a'));
IT_('santamaria','ft',1,'TENIS DO TREM',{c:'SANTA MARIA'},{c:'#c0322e',d:'#1b1b2a',k:'#ffd23f',h:.2});
IT_('camboriu','wr',1,'OCULOS DA ORLA',{c:'CAMBORIU'},{t:2,c:'#20d0e0',d:'#ffffff'});
IT_('chapeco','top',2,'CAMISA DESBRAVADOR',{c:'CHAPECO'},TP(16,'#8a3a24','#ffcf5a','#1f4a3a'));
IT_('itajai','hd',1,'CHAPEU DO PORTO',{c:'ITAJAI'},{t:8,c:'#f0e0b8',d:'#2a5a9a'});
IT_('rio','top',2,'CAMISA CALCADAO',{c:'RIO'},TP(12,'#f4f4f4','#23232f','#23232f'));
IT_('carazinho','wr',1,'MANGA DO PLANALTO',{c:'CARAZINHO'},{t:3,c:'#7a4ad0'});
/* kits por categoria */
IT_('ch1','top',0,'CAMISA ESTREIA',{k:'ch'},TP(11,'#f0f0f4','#2e86ff'));
IT_('ch2','sh',0,'SHORTS ESTREIA',{k:'ch'},{t:1,c:'#2e5ac0',d:'#f0f0f4'});
IT_('ch3','ft',0,'TENIS ESTREIA',{k:'ch'},{c:'#f4f4f4',d:'#2e86ff'});
IT_('ch4','hd',0,'FAIXA ESTREIA',{k:'ch'},{t:1,c:'#2e86ff'});
IT_('op1','top',0,'CAMISA ABERTO',{k:'op'},TP(5,'#20b0a0','#ffffff','#0f5a5a'));
IT_('op2','sh',0,'SHORTS ABERTO',{k:'op'},{t:2,c:'#0f5a5a','d':'#ffffff'});
IT_('op3','ft',0,'TENIS ABERTO',{k:'op'},{c:'#20b0a0',d:'#ffffff',k:'#0f5a5a'});
IT_('op4','hd',1,'VISEIRA ABERTO',{k:'op'},{t:2,c:'#ffffff',d:'#20b0a0'});
IT_('op5','wr',0,'PUNHOS ABERTO',{k:'op'},{t:1,c:'#20d0b8'});
IT_('op6','rk',1,'RAQUETE COMPASSO',{k:'op'},{s:1,c:'#f4f4f4',d:'#20b0a0',e:'#0f5a5a',p:2},{pre:2,for:-2});
IT_('ms1','top',1,'CAMISA MESTRE',{k:'ms'},TP(15,'#ff9a2e','#3a2a6a'));
IT_('ms2','sh',1,'SHORTS MESTRE',{k:'ms'},{t:3,c:'#3a2a6a',d:'#ff9a2e'});
IT_('ms3','ft',1,'TENIS MESTRE',{k:'ms'},{c:'#ff9a2e',d:'#3a2a6a',k:'#3a2a6a',h:.4});
IT_('ms4','hd',1,'BONE MESTRE',{k:'ms'},{t:3,c:'#3a2a6a',d:'#ff9a2e'});
IT_('ms5','rk',1,'RAQUETE MARTELO',{k:'ms'},{s:2,c:'#3a2a6a',d:'#ff9a2e',e:'#ff9a2e',p:1},{for:2,pre:-2});
IT_('mf1','top',2,'CAMISA FINALISTA',{k:'mf'},TP(21,'#0f7a5a','#fff0b0','#063a2c'));
IT_('mf2','sh',2,'SHORTS FINALISTA',{k:'mf'},{t:2,c:'#fff0b0',d:'#0f7a5a'});
IT_('mf3','ft',2,'TENIS FINALISTA',{k:'mf'},{c:'#fff0b0',d:'#0f7a5a',k:'#0f7a5a',h:.25});
IT_('mf4','hd',2,'BONE VIRADO',{k:'mf'},{t:4,c:'#0f7a5a',d:'#fff0b0'});
IT_('gi1','top',1,'CAMISA DA GIRA',{k:'gi'},TP(10,'#3a6ad0','#ffe0a0'));
IT_('gi2','sh',1,'SHORTS DA GIRA',{k:'gi'},{t:2,c:'#ffe0a0',d:'#3a6ad0'});
IT_('gi3','ft',1,'TENIS DA GIRA',{k:'gi'},{c:'#ffe0a0',d:'#3a6ad0'});
IT_('gi4','hd',1,'BONE DA GIRA',{k:'gi'},{t:3,c:'#ffe0a0',d:'#3a6ad0'});
IT_('gi5','wr',1,'OCULOS DA GIRA',{k:'gi'},{t:2,c:'#ff8a3d',d:'#1b1b2a'});
IT_('gi6','rk',2,'RAQUETE VENTO',{k:'gi'},{s:0,c:'#ffe0a0',d:'#3a6ad0',e:'#1a2a6a',p:6},{vel:2,for:-2});
IT_('el1','top',2,'CAMISA RELAMPAGO',{k:'el'},TP(7,'#2a1a4a','#ffe23f'));
IT_('el2','sh',2,'SHORTS RELAMPAGO',{k:'el'},{t:3,c:'#2a1a4a',d:'#ffe23f'});
IT_('el3','ft',2,'TENIS RELAMPAGO',{k:'el'},{c:'#ffe23f',d:'#2a1a4a',k:'#2a1a4a',h:.15});
IT_('el4','hd',2,'BANDANA RELAMPAGO',{k:'el'},{t:5,c:'#ffe23f',d:'#2a1a4a'});
IT_('el5','wr',2,'JOELHEIRA RELAMPAGO',{k:'el'},{t:5,c:'#ffe23f'});
IT_('el6','rk',2,'RAQUETE RELAMPAGO',{k:'el'},{s:2,c:'#2a1a4a',d:'#ffe23f',e:'#ffe23f',p:4},{top:2,pre:-2});
IT_('ma1','top',3,'MANTO DO MAJOR',{k:'ma'},TP(18,'#b01a4a','#ffe9a0','#5a0a2a'));
IT_('ma2','sh',3,'SHORTS DO MAJOR',{k:'ma'},{t:1,c:'#5a0a2a',d:'#ffe9a0'});
IT_('ma3','ft',3,'TENIS DO MAJOR',{k:'ma'},{c:'#ffe9a0',d:'#b01a4a',k:'#b01a4a',h:.2});
IT_('ma4','hd',3,'FAIXA DO MAJOR',{k:'ma'},{t:7,c:'#b01a4a',d:'#ffe9a0'});
IT_('ma5','wr',3,'MANGAS DO MAJOR',{k:'ma'},{t:4,c:'#ffffff',d:'#b01a4a'});
IT_('ma6','rk',3,'RAQUETE COROA',{k:'ma'},{s:1,c:'#ffe9a0',d:'#b01a4a',e:'#b01a4a',p:3,fx:'#ffe9a0'},{pre:3,for:-3});
/* capítulos da carreira e duplas chefes: grantItem('cap1'..'cap5','chefe1'..'chefe5') */
IT_('cap1','top',1,'CAMISA DA SERRA',{g:'cap1',w:'CAPITULO REGIONAL'},TP(13,'#7ec8f0','#2a5a7a','#ffffff'));
IT_('cap2','sh',2,'SHORTS TOP 10',{g:'cap2',w:'CAPITULO TOP 10 DO BPT'},{t:3,c:'#f4f4f4',d:'#ef3e36'});
IT_('cap3','top',2,'CAMISA EUROPA',{g:'cap3',w:'CAPITULO EUROPA'},TP(17,'#2a3a9a','#ffd23f','#fff6c0'));
IT_('cap4','rk',3,'RAQUETE HISTORICA',{g:'cap4',w:'CAPITULO PRIMEIRO MAJOR'},{s:0,c:'#c0f0ff',d:'#ff5ca8',e:'#ff5ca8',p:6,fx:'#ff9ad0'},{top:2,pre:1,for:-3});
IT_('cap5','hd',3,'LOUROS DO NUMERO 1',{g:'cap5',w:'CAPITULO NUMERO 1'},{t:6,c:'#3fae4a',d:'#ffd23f'});
IT_('chefe1','top',2,'CAMISA MURALHA',{g:'chefe1',w:'VENCA A MURALHA'},TP(22,'#c85a3a','#f0d8c0','#9a3a24'));
IT_('chefe2','ft',2,'TENIS LUNAR',{g:'chefe2',w:'VENCA A DUPLA DO GLOBO'},{c:'#e8f0ff',d:'#8a6aff',k:'#8a6aff',h:.08});
IT_('chefe3','rk',3,'RAQUETE CANHAO',{g:'chefe3',w:'VENCA O CANHAO DO POR 3'},{s:2,c:'#23232f',d:'#ff6a1c',e:'#ff6a1c',p:2,fx:'#ff8a2e'},{for:3,pre:-3});
IT_('chefe4','wr',2,'MANGAS VIBORA',{g:'chefe4',w:'VENCA A DUPLA DA VIBORA'},{t:4,c:'#5fd03a',d:'#1f5a24'});
IT_('chefe5','top',3,'MANTO NUMERO 1',{g:'chefe5',w:'VENCA A DUPLA NUMERO 1'},TP(21,'#1f1f2e','#ffc93f','#8a5a10'));
const CITYITEM={},GRANT={};ITEMS.forEach(i=>{if(i.o.c)CITYITEM[i.o.c]=i.id;if(i.o.g)GRANT[i.o.g]=i.id});
const kitOf=k=>ITEMS.filter(i=>i.o.k===k);
const itemWhere=i=>i.o.c?'CAMPEAO EM '+i.o.c:i.o.k?KITW[i.o.k]:i.o.w;
/* itens em jogo por categoria. Bronze e Silver não dão a peça épica do kit da gira */
const POOLS={CH:kitOf('ch'),OP:kitOf('op'),MS:kitOf('ms'),MF:kitOf('mf'),BR:kitOf('gi').filter(i=>i.r<2),SI:kitOf('gi').filter(i=>i.r<2),GO:kitOf('gi'),P2:kitOf('gi'),P1:kitOf('el'),MA:kitOf('ma'),FI:kitOf('ma')};
const DUPV=[1,2,3,6],SHOPV=[2,4,8,16],VICE=.35;
/* ---- posse ---- */
function itemsEnsure(){
  if(!car)return null;let I=car.items;
  if(!I){I=car.items={own:{},tk:0,q:[],got:{},shop:null};
    /* carreira anterior aos itens: cada título já ganho vale uma ficha */
    const n=Math.min(12,(car.trophies||[]).length);if(n){I.tk=n;pushNews('TITULOS ANTIGOS: +'+n+' FICHAS')}}
  I.own=I.own||{};I.q=I.q||[];I.got=I.got||{};I.tk=I.tk||0;
  const e=save.me.eq;if(e)for(const s in e)if(!ITM[e[s]]||ITM[e[s]].s!==s||!I.own[e[s]])delete e[s];
  return I;
}
const owns=id=>!!(car&&car.items&&car.items.own[id]);
const ownCount=()=>car&&car.items?ITEMS.filter(i=>car.items.own[i.id]).length:0;
function award(id,why){
  const I=itemsEnsure(),it=ITM[id];
  if(I.own[id]){const n=DUPV[it.r];I.tk+=n;I.q.push({id,w:why,d:n})}
  else{I.own[id]=1;I.q.push({id,w:why});pushNews('NOVO ITEM: '+it.n)}
}
function giveTk(n,why){const I=itemsEnsure();I.tk+=n;pushNews(why+': +'+n+(n>1?' FICHAS':' FICHA'))}
/* fim de capítulo ou vitória sobre chefe; cada chave vale uma única vez */
function grantItem(key){
  const id=GRANT[key];if(!car||!id)return false;const I=itemsEnsure();if(I.got[key])return false;
  I.got[key]=1;award(id,ITM[id].o.w);store();return true;
}
/* ---- o prêmio de cada torneio é fixo e conhecido antes de jogar ---- */
const iHash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return(h^h>>>13)>>>0};
function prizeFor(code,city){
  itemsEnsure();const L=POOLS[code];if(!L)return null;let i=iHash(code+city+car.season+'.'+car.week)%L.length;
  if(owns(L[i].id))i=(i+1)%L.length;   /* já tem? vale o próximo do kit; se também tiver, vira fichas */
  const c=CATS[code].nat?CITYITEM[city]:null;return{id:L[i].id,city:c&&!owns(c)?c:null};
}
const _enterTour=enterTour;enterTour=function(){_enterTour();if(car.tour){car.tour.pz=prizeFor(car.tour.code,car.tour.city);store()}};
function tourPrize(t,played){
  const pz=t.pz||prizeFor(t.code,t.city);if(!pz)return;const it=ITM[pz.id];
  if(t.champ===-1){
    if(played||it.r<2)award(pz.id,'CAMPEAO EM '+t.city);else giveTk(DUPV[it.r],'FINAL SIMULADA');
    if(played&&pz.city&&!owns(pz.city))award(pz.city,'EXCLUSIVO DE '+t.city);
  }else if(played&&(t.res[-1]||0)===t.R-1){
    if(Math.random()<VICE)award(pz.id,'VICE EM '+t.city);else giveTk(1,'VICE EM '+t.city);
  }
}
const _tourMatchDone=tourMatchDone;tourMatchDone=function(win,sim){
  const t=car.tour,fin=t.cur.length===2,r=_tourMatchDone(win,sim);
  if(!t.alive&&!t.pzDone){t.pzDone=1;tourPrize(t,fin&&!sim);store()}
  return r;
};
/* ---- vitrine: 4 itens de kit que faltam, trocada a cada 4 semanas ---- */
function shopList(){
  const I=itemsEnsure(),s=car.season*100+Math.floor(car.week/4);
  if(!I.shop||I.shop.s!==s)I.shop={s,l:ITEMS.filter(i=>i.o.k&&!I.own[i.id]).sort((a,c)=>iHash(a.id+s)-iHash(c.id+s)).slice(0,4).map(i=>i.id)};
  return I.shop.l.map(id=>ITM[id]).filter(Boolean);
}
function shopBuy(id){const I=itemsEnsure(),it=ITM[id];if(!it||I.own[id]||I.tk<SHOPV[it.r]||!shopList().includes(it))return false;I.tk-=SHOPV[it.r];I.own[id]=1;pushNews('NOVO ITEM: '+it.n);store();return true}
/* ---- vestir ---- */
function equip(id){const it=ITM[id];if(!it||!owns(id))return false;const e=save.me.eq||(save.me.eq={});e[it.s]=id;car.items.own[id]=2;store();return true}
function unequip(s){if(save.me.eq){if(s)delete save.me.eq[s];else save.me.eq={}}store()}
const duoOn=me=>me.duo!==0;
const setPieces=k=>({all:kitOf(k),on:kitOf(k).filter(i=>save.me.eq&&save.me.eq[i.s]===i.id).length});
const setDone=()=>Object.keys(KITS).some(k=>{const s=setPieces(k);return s.on===s.all.length});
const _happy=happy;happy=function(){const v=_happy();return car&&setDone()?clamp(v+3,0,100):v};
/* traço da raquete ganha: soma zero, vale só na carreira e se soma à raquete comprada */
const eqRk=()=>save.me.eq&&ITM[save.me.eq.rk]||null;
const _attrBonus=attrBonus;attrBonus=function(k){const v=_attrBonus(k),r=car?eqRk():null;return r&&r.b&&r.b[k]?v+r.b[k]:v};
const signed=n=>(n>0?'+':'')+n;
const traitTxt=b=>b?Object.keys(b).sort((a,c)=>b[c]-b[a]).map(k=>signed(b[k])+' '+ATN[k]):[];
/* ---- aparência ---- */
const GEARC={};
/* only = lista de slots (a dupla leva só camisa e shorts) */
function gearOf(me,only){
  const e=me&&me.eq;if(!e)return null;const ids=SLOTS.map(s=>s[0]).filter(s=>e[s]&&ITM[e[s]]&&(!only||only.includes(s))).map(s=>e[s]);if(!ids.length)return null;
  const key=ids.join('+');if(GEARC[key])return GEARC[key];const g={key};for(const id of ids)g[ITM[id].s]=ITM[id].a;return GEARC[key]=g;
}
const DUOS=['top','sh'];
function dress(p,g){
  p.gear=g||null;p.shirt3=p.shirt4=null;if(!g)return p;
  const T=g.top;if(T)Object.assign(p,{shirt:T.c,shirt2:T.d,shirt3:T.e||(T.p===4?mixh(T.c,T.d,.34):T.d),shirt4:mixh(T.c,T.d,.67),pat:T.p});
  if(g.sh)p.shorts=g.sh.c;if(g.ft)p.shoe=g.ft.c;if(g.rk)p.rktC=g.rk.c;
  p.punho=p.acc===3&&!g.wr?p.accC:null;   /* o punho do criador convive com o que vai na cabeça */
  if(g.hd){p.acc=g.hd.t===1||g.hd.t>4&&g.hd.t<8?1:2;p.accC=g.hd.c}else if(g.wr&&g.wr.t!==2&&!p.acc){p.acc=3;p.accC=g.wr.c}
  return p;
}
/* distância entre cores, próxima da percebida */
const cdist=(a,c)=>{const A=hex(a),C=hex(c),m=(A[0]+C[0])/2,r=A[0]-C[0],g=A[1]-C[1],l=A[2]-C[2];return Math.sqrt((2+m/256)*r*r+4*g*g+(2+(255-m)/256)*l*l)};
const TEAMGAP=170,ALTC=['#f2f2f2','#24305e','#ffd23f','#2e86ff','#ef3e36','#20c070','#b05cff','#ff8a3d'];
const farC=(L,av)=>L.slice().sort((a,c)=>Math.min(...av.map(q=>cdist(c,q)))-Math.min(...av.map(q=>cdist(a,q))))[0];
const RPAT=[0,1,2,3,5,6,9,10,11,12,14,15,16,18,19,21],RSEC=['#24305e','#f2f2f2','#1b1b2a','#ffd23f','#ef3e36','#2e86ff'];
/* uniforme das duplas chefes: basta o objeto da dupla ter boss: 1 a 5 */
const BOSSK=[null,
  {top:TP(22,'#c85a3a','#f0d8c0','#9a3a24'),sh:{t:2,c:'#5a2a1e',d:'#f0d8c0'},ft:{c:'#f0d8c0',d:'#5a2a1e'},rk:{s:1,c:'#c85a3a',d:'#f0d8c0',e:'#5a2a1e',p:3}},
  {top:TP(4,'#e8f0ff','#6a4ad0'),sh:{t:1,c:'#4a2a9a',d:'#e8f0ff'},ft:{c:'#e8f0ff',d:'#8a6aff',k:'#8a6aff',h:.08},hd:{t:8,c:'#e8f0ff',d:'#6a4ad0'},rk:{s:1,c:'#e8f0ff',d:'#6a4ad0',e:'#6a4ad0',p:2}},
  {top:TP(7,'#ff6a1c','#23232f'),sh:{t:3,c:'#23232f',d:'#ff6a1c'},ft:{c:'#23232f',d:'#ff6a1c'},wr:{t:5,c:'#23232f'},rk:{s:2,c:'#23232f',d:'#ff6a1c',e:'#ff6a1c',p:2,fx:'#ff8a2e'}},
  {top:TP(8,'#5fd03a','#1f5a24','#d8f05a'),sh:{t:1,c:'#1f5a24',d:'#5fd03a'},ft:{c:'#1f5a24',d:'#d8f05a'},wr:{t:4,c:'#1f5a24'},rk:{s:0,c:'#1f5a24',d:'#d8f05a',e:'#5fd03a',p:4}},
  {top:TP(21,'#1f1f2e','#ffc93f','#8a5a10'),sh:{t:2,c:'#1f1f2e',d:'#ffc93f'},ft:{c:'#ffc93f',d:'#1f1f2e',k:'#1f1f2e',h:.2},hd:{t:3,c:'#1f1f2e',d:'#ffc93f'},rk:{s:2,c:'#1f1f2e',d:'#ffc93f',e:'#ffc93f',p:3,fx:'#ffe08a'}}];
function rivalLook(){
  const o=oppPair||{},seed=iHash(o.n||'X'),me=P[0],av=[me.shirt];if(GBIG.has(me.pat)&&me.shirt2)av.push(me.shirt2);
  const near=c=>Math.min(...av.map(q=>cdist(c,q)))<TEAMGAP,B=BOSSK[o.boss|0];let g;
  if(B){let T=B.top;if(near(T.c)){const c=!near(T.d)?T.d:farC(ALTC,av);T=TP(T.p,c,cdist(c,T.c)>90?T.c:farC(RSEC,[c]),T.e)}g={...B,top:T}}
  else{
    let c=P[2].shirt;if(near(c))c=farC(ALTC,av);
    const p=o.pat>3?o.pat:RPAT[seed%RPAT.length],ok=RSEC.filter(q=>cdist(q,c)>TEAMGAP&&!near(q)),d=ok.length?ok[(seed>>>4)%ok.length]:farC(RSEC,[c,...av]);
    const sc=cdist(d,c)>TEAMGAP&&(seed>>>7)%3?d:'#24305e',k=(seed>>>9)%8;
    g={top:TP(p,c,d,p===17||p===16?c:d),sh:{t:(seed>>>12)%4,c:sc,d:sc===c?d:c},ft:{c:['#f0f0f4','#1b1b2a',c,d][(seed>>>14)%4],d:d},rk:{s:(seed>>>16)%3,c:[d,c,'#23233a'][(seed>>>18)%3],d:c,e:'#23233a',p:(seed>>>20)%7}};
    if(k<4)g.hd={t:[1,2,3,5][k],c:d,d:c};
  }
  g.key='r'+JSON.stringify(g);
  const h2={...g};delete h2.hd;h2.key=g.key+'b';   /* o segundo rival mantém a faixa azul que o identifica */
  dress(P[2],g);dress(P[3],B&&g.hd?g:h2);
}
/* cor do time no placar: camisa escura some no fundo, então vale a segunda cor */
const teamCol=p=>{const a=hex(p.shirt);return a[0]*.3+a[1]*.59+a[2]*.11<52&&p.shirt2?p.shirt2:p.shirt};
const _setupTeams=setupTeams;setupTeams=function(id,skill){
  _setupTeams(id,skill);P.forEach(p=>dress(p,null));if(twoP)return;
  const me=save.me;dress(P[0],gearOf(me));if(duoOn(me))dress(P[1],gearOf(me,DUOS));
  rivalLook();
};
/* ---- fluxo das telas (cward guarda-roupa, cprize revelação, cpz prêmio em jogo) ---- */
const _update=update;update=function(){
  const m0=mode;_update();if(sharing)return;
  if(mode===m0){if(mode==='cward')wardInput();else if(mode==='cprize')revealInput();else if(mode==='cpz')prizeInput()}
  if(car&&car.items&&car.items.q.length&&(mode==='career'||m0==='cdone'&&['cint','cseason'].includes(mode)))openReveal();
};
