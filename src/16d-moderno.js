/* ---------- interface moderna ----------
   A quadra e os atletas são em pixel; menus, carreira, pausa, placar e avisos usam a mesma letra, com cartões
   arredondados e toque direto. As telas antigas da carreira herdam o visual pelas funções uT/uPanel/uBtn;
   as telas de lista foram refeitas aqui, com o mesmo `cur` de antes (o direcional segue funcionando). */
const mainCx=cx;let mOver=false;
const modn=()=>cx===mainCx;   /* cenários em cache (casa, garagem) mantêm as formas em pixel; a letra é a mesma em tudo */
const MC={bg:'#0b1034',card:'#18215c',low:'#121a4a',on:'#2c3a8f',mut:'#a3abdf',ink:'#0b1034'};
/* ---- texto: acentos e minúsculas a partir dos textos em caixa alta do jogo ---- */
const ACW={};('abraçam acessório adversários aérea aéreo ambição amsterdã analógico andré anéis após aposentadoria aquário araucária até básica básico bandeja boné bônus botão botões cabeça calendário camaquã camboriú câmera campeão campeões canhão canhões cansaço capítulo capítulos carcaça cerâmica céu chapecó chapéu cirurgião clássicos coleção começa começar comece começou concessionária concluído concluídos confiança córdoba contraparede cádiz degradê diferença difíceis difícil disponíveis elétrico engraçado épico está estão estatísticas evolução faça fácil falcão família fôlego força forçado forçados física físico flórida gênova geração habilidade história histórica ibañez início incrível itajaí já joão josé júlia justiça lança lendário lenço lesão lição liftado luís luísa madrí málaga malmö máquina maré máximo média médio merecerão milão mônaco mário mão mãos música não nápoles nível notícias número números óculos opções ônus osório padrão página país parabéns paredões peças pé perdão pressão precisão prévia prêmio prêmios promoção próxima próximo química quaraí razão rápida rápido rápidos relâmpago relógio renovação salário são seda sequência sérgio só sofá também tão técnico tênis título títulos troféu troféus trovão turnê último vão víbora víboras vingança vitória vitórias você vocês voleadores vôlei espetacular exclusivo canhotos situação posição explosão atenção edição ação padrões proteção decisão visão mudança cabeçada balanço espaço preço avanço reação patrocínio mantém saída senão vença funções alguém ninguém porém além árbitro câmbio memória palácio até você área série séries líder líderes estádio público ótimo ótima péssimo último útil fã'.split(' ')).forEach(w=>{ACW[w.normalize('NFD').replace(/[\u0300-\u036f]/g,'')]=w});
Object.assign(ACW,{madri:'Madri',ibanez:'Ibáñez',bordeus:'Bordéus',haia:'Haia'});
const UPW=new Set(['BPT','FIP','XP','GT','SUV','TV','VS','NV','OK','II','GG','DE4']);
const CAPW=new Set();
('ADRIAN ALICANTE ALVA ALVES AMARAL AMSTERDA ANA ANDRE ARAUCARIA AXEL BARCELONA BENTO BERGAMO BETO BIA BORDEUS BRAM BRASIL BRAZ BRISTOL BRITO BRUM BRUNO BRUXELAS CADIZ CAIO CAMAQUA CAMBORIU CANO CARAZINHO CARLA CASTRO CELI CHALLENGER CHAPECO CID CLARA COPENHAGUE CORA CORDOBA CORREA CRUZ CURITIBA OPEN SPORTS BAIRRO PASSO FUNDO DANI DARIO DAVI DIEGO DORA DORNELES DUARTE ELENA ENZO ERECHIM ESTEVES ESTOCOLMO EUROPA EVA FALCAO FARIAS FELIPE FLORES FLORIPA FONTANA GABI GANTE GENOVA GIL GODOY GOES GRANADA HAIA HOLANDA HORTA HUGO IAGO IAN IARA IBANEZ IGOR IRIS ITAJAI IVAN JOAO JOINVILLE JORGE JU JULIA KLEIN KURT LAGO LARA LAURA LEAL LEME LEMOS LEO LEON LI LIA LILLE LINS LIVRAMENTO LOBATO LOBO LONDRES LU LUCA LUCAS LUIS LUISA MACEDO MADRI MAIA MALAGA MALMO MARBELLA MARCOS MARIA MARTA MASTER MATEO MATEUS MEIRA MELO MIGUEL MILAO MONACO MOTA MOURA MUNIQUE NAPOLES NERI NICE NICO NILO NINA NOEL NORA NOVAIS OSORIO OTTO PABLO PAIVA PARIS PAULA PAULO PAZ PEDRO PELOTAS PENA PORTO PRADO QUARAI QUIROGA RAFA RAFAEL RAMOS RAUL REIS RIBAS RIO RIOS RITA ROCHA ROMA ROSA ROTTERDAM RUI SALAZAR SALZBURGO SANTA SAUL SENA SERGIO SEVILHA SIQUEIRA SOFIA TATI TEIXEIRA TIAGO TOLEDO TOM TORRES TOULOUSE TURIM UPPSALA URIBE UTRECHT VALENCIA VARELA VAZ VEGA VENEZA VERONA VIANA VICTOR VILA VITOR WEBER XAVIER ZANETTI ZOE AURORA BRUMA MATCH POINT DIAS'.split(' ')).forEach(w=>CAPW.add(w));
const NOCAP=new Set(['VILA','PENA','PAZ','FLORES','ROSA','RAMOS','LAGO','CANO','LOBO','LEME','DIAS','LUZ','REIS','CRUZ','NICE','PORTO','MARCOS','PASSO','FUNDO','BAIRRO']);  /* também são palavras comuns: só em nomes compostos */
const NAMES=new Set();PAIRS.forEach(q=>{q.p.forEach(p=>NAMES.add(p[0]));NAMES.add(q.n)});if(typeof PLAYERS!=='undefined')try{PLAYERS.forEach(p=>NAMES.add(p.n))}catch(_){}
const CONT='\u200b',LIT='\u200c',tcM=new Map();
const FIXT=[[/\bJA E SEU\b/g,'já é seu'],[/\bA ESCOLHA E PARA\b/g,'A escolha é para'],[/\bVOCE ESTA\b/g,'você está'],[/^SAO /,'São '],[/\bPASSO FUNDO\b/g,'Passo Fundo'],[/\bBAIRRO SPORTS\b/g,'Bairro Sports'],[/\bPORTO ALEGRE\b/g,'Porto Alegre'],[/\bSANTA MARIA\b/g,'Santa Maria']];
function tcase(s){
  s=String(s);if(s[0]===LIT)return s.slice(1);let r=tcM.get(s);if(r!==undefined)return r;
  const cont=s[0]===CONT;let t=cont?s.slice(1):s;
  if(/[a-zà-ú]{2}/.test(t))r=t;
  else{
    const me=save.me||{},own=new Set(((me.name||'')+' '+(me.team||'')).split(' ').filter(w=>w.length>1));
    const nm=/^[A-Z .\/]+$/.test(t)&&(NAMES.has(t)||t.includes('/')||/^[A-Z]\.[A-Z]+$/.test(t)||/^[A-Z][A-Z]+ [A-Z][A-Z]+$/.test(t)&&CAPW.has(t.split(' ')[0])&&!UPW.has(t.split(' ')[0]));
    for(const[a,c]of FIXT)t=t.replace(a,c);
    t=t.replace(/([A-Z]{3,})\/([A-Z]{3,})/g,(m,a,c)=>[a,c].map(w=>{const l=ACW[w.toLowerCase()]||w.toLowerCase();return l[0].toUpperCase()+l.slice(1)}).join('/'));
    t=t.replace(/(\d)([oa])\b/g,(m,d,o)=>d+(o==='o'?'º':'ª')).replace(/(^|[^A-Za-z0-9À-ú])([A-Z][A-Z]*)(?![a-zà-ú])/g,(m,p,w,at,all)=>{
      if(UPW.has(w)||w.length===1&&(!'AEO'.includes(w)||w==='A'&&(/(\+ ?|(SEGURE|APERTE|SOLTE|SEGURA) )$/i.test(all.slice(0,at)+p)&&!/^ [A-Z]{2}/.test(all.slice(at+m.length)))||w==='A'&&/\+ ?$/.test(all.slice(0,at)+p)))return p+w;const lo=ACW[w.toLowerCase()]||w.toLowerCase();
      return p+(own.has(w)||nm&&w.length>0||CAPW.has(w)&&!NOCAP.has(w)?lo[0].toUpperCase()+lo.slice(1):lo)});
    if(!cont)if(!/^x\d/.test(t))t=t.replace(/^([^A-Za-zÀ-ú0-9$#]*)([a-zà-ú])/,(m,a,c)=>a+c.toUpperCase());
    t=t.replace(/([.!?] +|  +|: "|^")([a-zà-ú])/g,(m,a,c)=>a+c.toUpperCase());r=t}
  if(tcM.size>1500)tcM.clear();tcM.set(s,r);return r}
const FM6=s=>`600 ${s}px BC, "Arial Narrow", sans-serif`,FM8=s=>`italic 800 ${s}px BC, "Arial Narrow", sans-serif`;
const cmap=c=>c===MUT?MC.mut:c==='#55507a'||c==='#5a6294'||c==='#4a5284'?'#7079b8':c==='#05071a'?MC.ink:c;
/* y é o centro da linha */
function mT(s,x,y,sz,col,al,it,maxW){cx.font=it?FM8(sz):FM6(sz);cx.textAlign=al||'left';cx.textBaseline='alphabetic';cx.fillStyle=cmap(col);s=tcase(s);
  if(maxW){const w=cx.measureText(s).width;if(w>maxW){cx.save();cx.translate(x,y+sz*.35);cx.scale(maxW/w,1);cx.fillText(s,0,0);cx.restore();return}}cx.fillText(s,x,y+sz*.35)}
/* texto com contorno, para cima da quadra */
function oT(s,x,y,sz,col,al='center',lw){s=tcase(s);cx.save();if(cx===mainCx)cx.setTransform(DPX,0,0,DPX,0,0);cx.font=FM8(sz);cx.textAlign=al;cx.textBaseline='alphabetic';cx.lineJoin='round';cx.strokeStyle=MC.bg;cx.lineWidth=lw||Math.max(3.5,sz*.2);cx.strokeText(s,x,y+sz*.35);cx.fillStyle=cmap(col);cx.fillText(s,x,y+sz*.35);cx.restore()}
const _wrapP=wrap;wrap=function(s,n){return _wrapP(s,Math.round(n*1.3)).map((l,i)=>i?CONT+l:l)};
/* quebra por largura real */
function mWrap(s,w,sz){cx.font=FM6(sz);const out=[];let l='';for(const q of tcase(s).split(' ')){const t=(l+' '+q).trim();if(l&&cx.measureText(t).width>w){out.push(l);l=q}else l=t}if(l)out.push(l);return out}
/* ---- formas ---- */
function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function mCard(x,y,w,h,col,edge,r=11){rr(x,y,w,h,r);cx.fillStyle=col||MC.card;cx.fill();if(edge){rr(x+.75,y+.75,w-1.5,h-1.5,r-.75);cx.strokeStyle=edge;cx.lineWidth=1.5;cx.stroke()}}
const PCOL={'#1a2254':MC.card,'#141a40':MC.low,'#12163a':MC.low,'#10163a':MC.low,'#10143a':'#0f1640','#2b3470':MC.on,'#1c2248':'#141c4c'},NOE=new Set(['#3a4488','#2a3060','#2c356e','#05071a']);
const _uP=uPanel;uPanel=function(x,y,w,h,col='#1a2254',edge='#3a4488',hi_){if(!modn())return _uP(x,y,w,h,col,edge,hi_);mCard(x,y,w,h,PCOL[col]||col,NOE.has(edge)?null:edge,Math.min(10,h*.32))};
const _uSh=uShadow;uShadow=function(x,y,w,h){if(!modn())_uSh(x,y,w,h)};
const _uBv=uBevel;uBevel=function(x,y,w,h,col,d){if(!modn())return _uBv(x,y,w,h,col,d);rr(x,y,w,h,Math.min(5,h/2));cx.fillStyle=PCOL[col]||col;cx.fill()};
const _uG=uGrad;uGrad=function(x,y,w,h,a,c,st_){if(!modn())return _uG(x,y,w,h,a,c,st_);if(w<1||h<1)return;const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,c);cx.fillStyle=g;if(h<14){rr(x,y,w,h,h/2);cx.fill()}else cx.fillRect(x,y,w,h)};
const _uBr=uBar;uBar=function(x,y,w,v,col){if(!modn())return _uBr(x,y,w,v,col);mBar(x,y,w,7,v,col)};
function mBar(x,y,w,h,v,col,bg){rr(x,y,w,h,h/2);cx.fillStyle=bg||'#0a0f33';cx.fill();const f=w*clamp(v,0,1);if(f>1){rr(x,y,Math.max(h,f),h,h/2);cx.fillStyle=col;cx.fill()}}
const _uF=uFocus;uFocus=function(x,y,w,h){if(!modn())return _uF(x,y,w,h);rr(x-1,y-1,w+2,h+2,Math.min(12,h*.34));cx.strokeStyle=ACC;cx.lineWidth=2.2;cx.stroke()};
const _uB=uBtn;uBtn=function(x,y,w,h,lab,col,on,ic){if(!modn())return _uB(x,y,w,h,lab,col,on,ic);
  const y_=col===ACC;mCard(x,y,w,h,y_?ACC:PCOL[col]||col,null,Math.min(12,h*.36));const s=h>=30?19:15,L_=tcase(lab);cx.font=FM8(s);const tw=Math.min(w-14-(ic?20:0),cx.measureText(L_).width),X=x+w/2+(ic?9:0);
  if(ic==='play'){const px_=X-tw/2-17,cy=y+h/2;cx.beginPath();cx.moveTo(px_,cy-7);cx.lineTo(px_+11,cy);cx.lineTo(px_,cy+7);cx.closePath();cx.fillStyle=y_?MC.ink:WHITE;cx.fill()}else if(ic)uIcon(ic,X-tw/2-24,y+h/2-10,1.2);
  mT(L_,X,y+h/2,s,y_?MC.ink:WHITE,'center',true,w-14-(ic?20:0));if(on&&!y_)uFocus(x,y,w,h)};
const _uIc=uIcon;uIcon=function(k,x,y,s=2){if(!modn()||s===Math.round(s))return _uIc(k,x,y,s);cx.save();cx.translate(x,y);cx.scale(s/2,s/2);cx.imageSmoothingEnabled=true;_uIc(k,0,0,2);cx.restore();cx.imageSmoothingEnabled=false};
/* ao abrir uma tela, o foco vai para o conteúdo, não para o voltar */
const _uEn=uiEnd;uiEnd=function(){if(uiNext.length>1&&(uiFocus==null||!uiNext.some(h=>h.id===uiFocus)))uiFocus=(uiNext.find(h=>h.id!=='back'&&!/^(tab|st|cp|wt|dc)\d/.test(h.id))||uiNext[0]).id;_uEn()};
const _uV=uVignette;uVignette=function(){if(!modn())_uV()};
const _uBg=uiBg;uiBg=function(){if(!modn())return _uBg();Rh(0,0,320,576,MC.bg)};
const _bdg=badge;badge=function(x,y,n){if(!modn())return _bdg(x,y,n);cx.beginPath();cx.arc(x+9,y+8,8.5,0,7);cx.fillStyle=RED;cx.fill();mT(String(n),x+9,y+8,13,WHITE,'center')};
const _dim=dim;dim=function(a){if(!modn())return _dim(a);cx.fillStyle=`rgba(11,16,52,${a>=.78?1:a})`;cx.fillRect(0,0,CW,CH)};
function mTag(s,x,y,col,al='center'){s=tcase(s);cx.font=FM6(13);const w=cx.measureText(s).width+16,X=al==='center'?x-w/2:al==='right'?x-w:x;rr(X,y-10,w,20,10);cx.fillStyle=col;cx.fill();mT(s,X+w/2,y,13,MC.ink,'center');return w}
/* cabeçalho com voltar tocável */
function mBack(){tcTap.b=1}
function mHead(title,right,rc,act){if(act===false){mT(title,14,23,27,WHITE,'left',true);return}const f=uiHit('back',0,0,52,46,act||mBack);cx.beginPath();cx.arc(23,23,14,0,7);cx.fillStyle=f&&!MD[mode]?ACC:MC.on;cx.fill();cx.strokeStyle=f&&!MD[mode]?MC.ink:WHITE;cx.lineWidth=2.4;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(25.5,17);cx.lineTo(19.5,23);cx.lineTo(25.5,29);cx.stroke();
  mT(title,46,23,27,WHITE,'left',true,right?190:262);if(right)mT(right,310,23,16,rc||WHITE,'right')}
subHeader=function(ic,title,right){mHead(title,right,GRN,()=>subBack())};
/* linha de lista: rótulo à esquerda, valor à direita; amarela quando escolhida */
let tapX=0;const _cTap=canvasTapAt;canvasTapAt=function(x,y){_cTap(x,y);if(tapQ)tapX=tapQ[0]};
const press=k=>{tcTap[k]=1};
function mRow(i,x,y,w,h,lab,val,o={}){
  const on=cur===i&&!o.off;uiHit('m'+i,x,y,w,h,()=>{const was=cur===i;cur=i;if(o.act)o.act();else if(o.adj)press(tapX<x+w*.5&&was?'left':'right');else if(!(o.pick&&!was))press('a')});
  mCard(x,y,w,h,on?ACC:o.bg||MC.card,on?null:o.edge);const c=on?MC.ink:o.dis?'#7079b8':o.lc||WHITE,cy=y+h/2,s=o.s||(h>=38?18:15.5);let tx=x+14;
  if(o.ic){uIcon(o.ic,x+9,cy-12,1.4);tx=x+44}
  const vw=o.sw?40:val!=null&&val!==''?(cx.font=FM6(s-1),cx.measureText(tcase(val)).width+(o.adj?26:0)):0;
  if(o.sub){mT(lab,tx,cy-8,s,c,'left',false,x+w-tx-14-vw);mT(o.sub,tx,cy+10,13.5,on?'#4a3c08':MC.mut,'left',false,x+w-tx-14-vw)}else mT(lab,tx,cy,s,c,'left',false,x+w-tx-14-vw);
  if(o.sw){rr(x+w-46,cy-8,o.adj&&on?22:34,16,8);cx.fillStyle=o.sw;cx.fill();cx.strokeStyle=on?MC.ink:'#4a56a8';cx.lineWidth=1.5;cx.stroke();if(on)mChev(x+w-13,cy,1,MC.ink)}
  else if(val!=null&&val!==''){if(o.adj&&on){mChev(x+w-13,cy,1,MC.ink);mT(val,x+w-24,cy,s-1,MC.ink,'right');mChev(x+w-24-cx.measureText(tcase(val)).width-9,cy,-1,MC.ink)}else mT(val,x+w-(o.adj?24:14),cy,s-1,on?MC.ink:o.vc||MC.mut,'right')}
  else if(o.go)mChev(x+w-16,cy,1,on?MC.ink:MC.mut);
  return on}
function mChev(x,y,d,col){cx.strokeStyle=col;cx.lineWidth=2.2;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(x-2.5*d,y-5);cx.lineTo(x+2.5*d,y);cx.lineTo(x-2.5*d,y+5);cx.stroke()}
/* botão grande que equivale ao A */
function mGo(lab,y,o={}){const on=o.i==null||cur===o.i,x=o.x??12,w=o.w??296,h=o.h??44;uiHit('go'+(o.k||lab),x,y,w,h,o.act||(()=>{if(o.i!=null)cur=o.i;press(o.b||'a')}));mCard(x,y,w,h,o.dis?'#232c66':on?ACC:MC.on,null,13);mT(lab,x+w/2,y+h/2,h>=40?22:17,o.dis?'#7079b8':on?MC.ink:WHITE,'center',true,w-16)}
/* rodapé: o que A e B fazem */
function mFoot(a,b_,y=560){const P_=[];if(a)P_.push(['A',a,ACC,MC.ink]);if(b_)P_.push(['B',b_,'#4f7bff',WHITE]);cx.font=FM6(13.5);const ws=P_.map(p=>cx.measureText(p[1]).width+24);let x=160-(ws.reduce((q,v)=>q+v,0)+(P_.length-1)*18)/2;
  P_.forEach((p,i)=>{cx.beginPath();cx.arc(x+8,y,8,0,7);cx.fillStyle=p[2];cx.fill();mT(p[0],x+8,y,12,p[3],'center',true);mT(p[1],x+21,y,13.5,MC.mut);x+=ws[i]+18})}
function mLines(L_,x,y,sz,col,al='center',lh=sz*1.25){L_.forEach((l,i)=>mT((i?CONT:'')+l,x,y+i*lh,sz,col,al))}
const para=(s,x,y,w,sz,col,al='center',lh)=>{const L_=mWrap(s,w,sz);mLines(L_,x,y,sz,col,al,lh);return L_.length};
const thumbOf=a=>thumbP({shirt:'#e8ecff',shirt2:'#24305e',pat:0,shorts:'#24305e',hs:a[1],hair:a[2],skin:typeof a[3]==='number'?SKINS[a[3]]:a[3]},1);
const pairFig=(pr,x,y,s)=>pr.p.forEach((a,i)=>{const p=thumbOf(a);p.shirt=pr.c;drawFig(p,x+(i?1:-1)*24*s,y,s)});
const starN=(n,x,y,col)=>{for(let i=0;i<n;i++){cx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?2.2:5;cx[k?'lineTo':'moveTo'](x-i*11+Math.cos(a)*r,y+Math.sin(a)*r)}cx.closePath();cx.fillStyle=col;cx.fill()}};
/* ---- telas ---- */
const MD={
title(){
  const g=cx.createLinearGradient(0,0,0,576);g.addColorStop(0,'rgba(11,16,52,.72)');g.addColorStop(.2,'rgba(11,16,52,.3)');g.addColorStop(.42,'rgba(11,16,52,.96)');g.addColorStop(1,MC.bg);cx.fillStyle=g;cx.fillRect(0,0,320,576);
  cx.lineJoin='round';for(const[s,x,y,z,c]of[['PADEL',14,96,92,WHITE],['ADVANCE',14,158,62,ACC]]){cx.font=FM8(z);cx.textAlign='left';cx.textBaseline='alphabetic';cx.strokeStyle=MC.bg;cx.lineWidth=9;cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
  const n=save.slots.filter(Boolean).length,S_=(i,x,y,w,h,lab,sub,ic)=>{const on=cur===i;uiHit('m'+i,x,y,w,h,()=>{cur=i;press('a')});mCard(x,y,w,h,on?ACC:i?MC.card:MC.on,null,14);const k=h>=80?2:1.4;uIcon(ic,x+12,y+h/2-8*k-1,k);const tx=x+18+18*k;mT(lab,tx,y+h/2-(h>=80?11:9),h>=80?30:20,on?MC.ink:WHITE,'left',true,x+w-tx-8);mT(sub,tx,y+h/2+(h>=80?16:11),h>=80?16:13.5,on?'#4a3c08':MC.mut,'left',false,x+w-tx-8)};
  S_(0,12,226,296,88,'CARREIRA',n?(n>1?n+' carreiras salvas':'1 carreira salva'):'Crie seu atleta e suba no ranking','trophy');
  S_(1,12,324,144,62,'DESAFIOS','Hoje: '+tcase(todays().t).toLowerCase(),'heart');S_(2,164,324,144,62,'ESCOLA','Aprenda os golpes','evo');
  S_(3,12,394,144,62,'AMISTOSO','Partida rápida','shirt');S_(4,164,394,144,62,'2 JOGADORES','No teclado','pair');S_(5,12,464,296,54,'OPCOES','Quadra, câmera, som e controles','gear');
  if(canInstall()){const on=cur===6;uiHit('m6',12,524,296,38,()=>{cur=6;press('a')});mCard(12,524,296,38,on?ACC:MC.low,on?null:GRN,12);mT('Adicionar à Tela de Início',28,536,16,on?MC.ink:GRN,'left');mT('Abre em tela cheia e funciona sem internet',28,552,12.5,on?'#4a3c08':MC.mut,'left');mChev(294,543,1,on?MC.ink:GRN)}else mFoot('Escolher')},
cmenu(){
  mHead('CARREIRA');const n=save.slots.filter(Boolean).length;
  mCard(12,60,296,190,MC.low);uTrophy(128,82,4,ACC);para('Crie seu atleta, escolha torneios e suba do circuito brasileiro até a gira europeia.',160,184,250,17,WHITE);
  mRow(0,12,264,296,64,'NOVA CARREIRA','',{sub:'Crie um atleta do zero',s:21,go:1});mRow(1,12,336,296,64,'CARREGAR','',{sub:n?n+' de 3 espaços em uso':'Nenhuma carreira salva',s:21,go:1,dis:!n});mRow(2,12,408,296,44,'VOLTAR','',{});mFoot('Escolher','Voltar')},
cslots(){
  mHead(slotMode==='new'?'NOVA CARREIRA':'CARREGAR');
  for(let i=0;i<3;i++){const m=slotMeta(save.slots[i]),y=62+i*114,on=i===cur;uiHit('m'+i,12,y,296,104,()=>{if(slotConfirm)return;cur=i;press('a')});mCard(12,y,296,104,on?ACC:MC.card);const c=on?MC.ink:WHITE,q=on?'#4a3c08':MC.mut;
    mT('Espaço '+(i+1),26,y+20,14,q);if(m){mT(m.n,26,y+48,30,c,'left',true,190);mT('Temporada '+m.season+', semana '+(m.week+1),26,y+80,16,q);mT(String(m.titles),292,y+46,34,c,'right',true);mT(m.titles===1?'título':'títulos',292,y+76,14,q,'right')}else mT('Vazio',26,y+56,24,on?MC.ink:'#7079b8','left',true)}
  mRow(3,12,408,296,44,'VOLTAR','');
  if(slotConfirm){uiNext=[];Rh(0,0,320,576,'rgba(11,16,52,.82)');mCard(20,196,280,170,MC.card,RED,16);mT('Apagar a carreira '+(cur+1)+'?',160,226,24,WHITE,'center',true);para('O atleta salvo neste espaço será perdido.',160,258,240,16,MC.mut);mGo('NAO',306,{x:32,w:124,b:'b',i:-1});mGo('APAGAR',306,{x:164,w:124})}else mFoot('Escolher','Voltar')},
cattr(){
  mHead('ATRIBUTOS',startPts?'Restam '+startPts:'Pronto',startPts?ACC:GRN);
  ['vel','for','pre','top'].forEach((k,i)=>{const y=58+i*76,on=cur===i,v=save.attr[k],bn=attrBonus(k);uiHit('m'+i,12,y,296,68,()=>{cur=i;press(tapX<160?'left':'right')});mCard(12,y,296,68,on?MC.on:MC.card,on?ACC:null);
    mT(ATN[k],62,y+22,19,WHITE);mT(String(v)+(bn?signed(bn):''),258,y+22,22,ACC,'right',true);mBar(62,y+42,196,8,v/99,on?ACC:GRN);if(bn>0)mBar(62+196*v/99,y+42,196*bn/99,8,1,BLU);
    for(const[x,s]of[[36,'-'],[284,'+']]){cx.beginPath();cx.arc(x,y+34,15,0,7);cx.fillStyle='#3a49a8';cx.fill();Rh(x-6,y+33,12,2.5,WHITE);if(s==='+')Rh(x-1,y+28,2.5,12,WHITE)}});
  mRow(4,12,366,296,42,'DIFICULDADE',DIFF_N[newDiff],{adj:1});const me=save.me;mT('Bônus: '+tcase(STYLE_N[me.style]).toLowerCase()+', '+tcase(SIDE_N[me.side]).toLowerCase(),160,428,15.5,BLU,'center');mT('Máximo de '+START_MAX+' em cada um para começar',160,448,14.5,MC.mut,'center');
  mGo('COMECAR',470,{i:5,dis:startPts>0&&cur!==5});if(startPts&&cur===5)mT('Distribua os '+startPts+' pontos que faltam',160,530,14.5,RED,'center');mFoot('Confirmar','Visual')},
friendly(){
  mHead('AMISTOSO');const pr=PAIRS[friendly.pair];mCard(12,58,296,212,MC.low);cx.save();rr(12,58,296,212,11);cx.clip();gPoly(cx,[[12,190],[308,166],[308,270],[12,270]],'#2a58cf');gPoly(cx,[[12,190],[308,166],[308,169],[12,193]],'#e8f0ff');cx.restore();
  pairFig(pr,160,236,1.9);mT(STY[pr.s].n,160,76,14.5,MC.mut,'center');mT(pr.p[0][0],24,256,15.5,WHITE,'left');mT(pr.p[1][0],296,256,15.5,WHITE,'right');
  const a=friendly.ath??-1,an=a>=0&&save.slots[a]?save.slots[a].prof.me.name:'PADRAO';
  mRow(0,12,282,296,46,'DUPLA RIVAL',pr.n,{adj:1});mRow(1,12,334,296,46,'NIVEL',['FACIL','MEDIO','DIFICIL'][friendly.lvl],{adj:1});mRow(2,12,386,296,46,'SEU ATLETA',an,{adj:1});
  mT(friendly.lvl===0?'No fácil, a quadra mostra onde a bola vai cair.':'Ganhe a partida e leve 1 ponto de evolução.',160,452,15,MC.mut,'center');mGo('JOGAR',476);mFoot('Jogar','Voltar')},
twop(){
  mHead('2 JOGADORES');[['Jogador 1',SHIRTS[save.me.shirt],[['Mover','W  A  S  D'],['Golpe (A)','F'],['Globo (B)','G'],['Parceiro','Q']]],['Jogador 2',BLU,[['Mover','Setas'],['Golpe (A)','L'],['Globo (B)','K'],['Parceiro','P']]]].forEach(([n,c,R_],j)=>{const y=60+j*176;mCard(12,y,296,166);Rh(12,y+22,4,24,c);mT(n,28,y+34,24,WHITE,'left',true);R_.forEach(([l,v],i)=>{mT(l,28,y+68+i*24,16.5,MC.mut);mT(v,292,y+68+i*24,16.5,WHITE,'right')})});
  mT('Precisa de um teclado. Enter pausa.',160,430,16,MC.mut,'center');mGo('COMECAR',456);mFoot('Começar','Voltar')},
options(){
  mHead('OPCOES');const o=save.opts,yn=v=>v?'SIM':'NAO',rows={0:['Quadra',COURTS[o.court].n],1:['Câmera',CAMS[o.cam].n==='FUNDO'?'Atrás da quadra':'Aérea'],2:['No 40 iguais',o.golden?'Ponto de ouro':'Vantagem'],3:['Marca do quique',yn(o.marker)],4:['Tamanho dos botões',['Pequeno','Médio','Grande','Gigante'][o.btn]],5:['Som',yn(o.sound)],7:['Música',yn(o.music)],8:['Dicas na partida',yn(o.tips)],9:['Backup do progresso',''],10:['Anel na bola',yn(o.timing!==false)],11:['Torcida',yn(o.crowd)],12:['Atletas',rigOn()?'Animados':o.spr==='px'?'Pixel':'Clássicos'],13:['Golpe',o.assist?'Assistido':'No tempo'],14:['Tempo do anel',o.assist?'-':RING_N[ringOpt()]],15:['Qualidade',QUAL_N[o.qual||0]]};
  OPT_ORD.forEach((id,i)=>{const[l,v]=rows[id];mRow(i,12,52+i*31+OPT_GAP[i]*.8,296,28,l,v,{adj:id!==9,go:id===9,s:15.5})});
  const t=OPT_TIP[OPT_ORD[cur]];if(t)mT(t,160,538,14.5,BLU,'center');mFoot('Mudar','Voltar')},
create(){
  const me=save.me,p0=cpage===0;mHead(p0?'SEU ATLETA':'SUA DUPLA',p0?'1 de 2':'2 de 2',MC.mut);
  const rows=p0?[['Nome',me.name||'---'],['Lado',SIDE_N[me.side]],['Mão',HAND_N[me.lefty]],['Estilo',STYLE_N[me.style]],['Cabelo',HS_N[me.hs]],['Cor do cabelo',null,HAIRS[me.hair]],['Pele',null,SKINS[me.skin]],['Acessório',ACC_N[me.acc]],['Cor do acessório',null,ACCS[me.accC]],['Tênis',null,SHOES[me.shoe]],['Raquete',null,RKTC[me.rkt]]]:[['Nome da dupla',me.team||'---'],['Cor principal',null,SHIRTS[me.shirt]],['Segunda cor',null,KIT2[me.c2]],['Estampa',PAT_N[me.pat]]];
  mCard(12,52,296,p0?164:220,MC.low);cx.save();rr(12,52,296,p0?164:220,11);cx.clip();const fy=p0?160:216;gPoly(cx,[[12,fy],[308,fy-22],[308,290],[12,290]],'#2a58cf');gPoly(cx,[[12,fy],[308,fy-22],[308,fy-19],[12,fy+3]],'#e8f0ff');cx.restore();cx.imageSmoothingEnabled=false;
  if(p0){ellH(160,204,40,7,'rgba(4,8,30,.4)');cx.drawImage(bigAthlete(meLook(1),40,slowYaw(),'idle'),30,0,252,270,76,46,168,180)}else{drawFig(meLook(1),104,250,2.6);drawFig(duoLook(1),216,250,2.6);mT(me.team||me.name||'Você',160,72,20,WHITE,'center',true)}
  const h=p0?25:44,y0=p0?221:284,g=p0?27.4:50;rows.forEach(([l,v,sw],i)=>mRow(i,12,y0+i*g,296,h,l,v,{sw,adj:i>0,s:p0?15.5:18}));
  if(p0)mGo('CONTINUAR',530,{i:11,h:36,k:'n'});else{mGo('PRONTO',490,{i:4,h:42});if(createRet&&car)mGo('GUARDA-ROUPA',538,{i:5,h:30})}
  if(!(p0||createRet&&car))mFoot('Confirmar','Voltar')},
name(){
  mHead(nameTarget==='team'?'NOME DA DUPLA':'SEU NOME','Até '+nameMax()+' letras',MC.mut);mCard(12,58,296,64,MC.low,ACC);mT(nameBuf+(Math.floor(frame/16)%2&&nameBuf.length<nameMax()?'|':' '),160,90,36,WHITE,'center',true);
  for(let i=0;i<28;i++){const c=i%7,r=(i/7)|0,x=12+c*42.6,y=140+r*54,on=i===nameCur,ch=NAMEGRID[i];uiHit('k'+i,x,y,42,54,()=>{nameCur=i;press('a')});mCard(x,y,40,48,on?ACC:MC.card,null,9);if(ch==='<'){mChev(x+18,y+24,-1,on?MC.ink:WHITE);Rh(x+17,y+23,10,2.2,on?MC.ink:WHITE)}else if(ch===' ')Rh(x+10,y+28,20,2.4,on?MC.ink:WHITE);else mT(ch,x+20,y+24,24,on?MC.ink:WHITE,'center')}
  uiHit('kok',12,366,296,46,()=>press('start'));mCard(12,366,296,46,nameCur===28?ACC:MC.on,null,13);mT('Confirmar',160,389,23,nameCur===28?MC.ink:WHITE,'center',true);mT('Toque nas letras ou use o teclado',160,436,15.5,MC.mut,'center');mFoot('Letra','Apagar')},
chal(){
  mHead('DESAFIOS');const D=todays(),d=dailyState(),done=!!d.done[dayKey()],pr=PAIRS[dayKey()%PAIRS.length];
  mCard(12,58,296,226,MC.low,done?GRN:null);mTag(done?'Feito hoje':'Desafio do dia',26,82,done?GRN:ACC,'left');mT(D.t,26,116,40,WHITE,'left',true,170);para(D.d.join(' '),26,152,150,17,MC.mut,'left');mT('Contra '+tcase(pr.n),26,254,15.5,BLU);cx.save();rr(180,58,128,226,11);cx.clip();pairFig(pr,242,250,1.35);cx.restore();
  mRow(0,12,296,296,58,'DESAFIO DO DIA',d.streak?String(d.streak):'',{sub:d.streak?'Dias seguidos cumpridos':'Cumpra um por dia e faça sequência',s:20});mRow(1,12,362,296,58,'RELAMPAGO','',{sub:'Um game só, com ponto de ouro',s:20,go:1});mRow(2,12,428,296,44,'VOLTAR','');mFoot('Jogar','Voltar')},
backup(){
  mHead('BACKUP');mCard(12,58,296,150,MC.low);para('Seu progresso fica só neste aparelho.',160,88,250,20,WHITE);para('Exporte de vez em quando para não perder a carreira se trocar de celular ou limpar o navegador.',160,142,256,16,MC.mut);
  mRow(0,12,222,296,58,'EXPORTAR','',{sub:'Salva ou copia o seu progresso',s:20,go:1});mRow(1,12,288,296,58,'RESTAURAR','',{sub:'Troca o progresso atual pelo do backup',s:20,go:1});mRow(2,12,354,296,44,'VOLTAR','');mFoot('Escolher','Voltar')},
school(){
  const n=LESSONS.length,dn=LESSONS.filter((_,i)=>save.school[i]).length;mHead('ESCOLA',dn+' de '+n,dn===n?GRN:MC.mut);const h=Math.min(34,(392-n*4)/n);
  LESSONS.forEach((L_,i)=>{const y=54+i*(h+4),on=mRow(i,12,y,296,h,(i+1)+'  '+tcase(L_.t),'',{s:17,pick:1});if(save.school[i]){cx.strokeStyle=on?MC.ink:GRN;cx.lineWidth=2.6;cx.beginPath();cx.moveTo(284,y+h/2);cx.lineTo(289,y+h/2+5);cx.lineTo(298,y+h/2-6);cx.stroke()}});
  const y=54+n*(h+4)+4;mRow(n,12,y,296,38,'TREINO LIVRE',FREE_N[freeSel],{adj:1});const L_=LESSONS[cur],by=y+46;mCard(12,by,296,Math.max(40,504-by),MC.low);para(L_?L_.l.join(' '):'A máquina lança bolas sem parar. Use Pausa para sair.',160,by+22,264,16.5,BLU);mGo('COMECAR',510,{h:36});mFoot('Começar','Voltar',562)},
ctour(){
  const t=car.tour,o=tourOpp(),op=pairObj(o),n=t.cur.length,nat=CATS[t.code].nat,bs=o>=0&&isBoss(o),rv=car.rv&&o===car.rv.k,hh=h2hOf(o),ri=indivRank(),rkOf=i=>ri.findIndex(x=>x.i===i)+1;
  cx.save();cx.beginPath();cx.rect(0,0,320,190);cx.clip();cx.imageSmoothingEnabled=false;cx.drawImage(sceneCanvas(t.city),0,0,320,178);const g=cx.createLinearGradient(0,0,0,190);g.addColorStop(0,'rgba(11,16,52,.35)');g.addColorStop(.5,'rgba(11,16,52,.66)');g.addColorStop(1,MC.bg);cx.fillStyle=g;cx.fillRect(0,0,320,190);cx.restore();
  mTag(CATS[t.code].s,16,24,CATS[t.code].col,'left');mT(t.city,16,58,34,WHITE,'left',true,288);mT(ROUNDN(n),16,92,24,ACC,'left',true);mT(nat?'Melhor de 3 games':'Set de 6 games',304,92,15.5,WHITE,'right');
  mCard(12,114,296,196,MC.card,bs?RED:rv?'#ff9ae8':null);if(bs||rv)mTag(bs?'Chefe: '+tcase(BOSS[chN()].nick):'Seu maior rival',160,114,bs?RED:'#ff9ae8');
  {const D=chapDuo(o,1);cx.save();rr(14,130,120,150,8);cx.clip();drawFig(D[0],48,272,2);drawFig(D[1],100,272,2);cx.restore()}
  op.p.forEach((pp,i)=>{mT(pp[0],140,142+i*36,17.5,WHITE,'left',false,124);mT('#'+rkOf(car.teams[o][i]),298,142+i*36,15.5,MC.mut,'right');});mT(STY[op.s].n,140,208,15,MC.mut);if(hh.w+hh.l)mT((isRival(o)?'Desafeto: ':'Confronto: ')+hh.w+'V '+hh.l+'D',140,230,15,isRival(o)?RED:MC.mut);
  const ts=teamSk(o),ms=teamSk(-1);mT('Eles',140,254,14,MC.mut);mBar(178,250,120,8,ts/3.7,RED);mT('Vocês',140,274,14,MC.mut);mBar(178,270,120,8,ms/3.7,GRN);mT('Chance '+Math.round(winP(-1,o)*100)+'%',28,294,15.5,WHITE);mT('Físico '+car.cond,298,294,15.5,car.cond<35?RED:MC.mut,'right');
  const z=t.pz;if(z){const r=RAR[ITM[z.id].r];mCard(12,318,296,44,MC.low,r[1]);itemIcon(ITM[z.id],22,321,1.5);mT(n===2?'Jogue a final: vale item':'Prêmio do campeão',66,340,16,WHITE);mT(r[0],298,340,15,r[1],'right')}
  const y=z?372:326;mGo('JOGAR',y,{i:0,h:56});mGo('SIMULAR',y+64,{i:1,x:12,w:144,h:42});mGo('DESISTIR',y+64,{i:2,x:164,w:144,h:42});mFoot('Escolher')},
cdone(){
  const t=car.tour;if(!t){mT('...',160,280,20,WHITE,'center');return}const ch=t.champ===-1,idx=t.R-(t.res[-1]||0),col=CATS[t.code].col;
  if(ch){gradM(0,0,320,290,'#5a3f08',MC.bg);for(let i=0;i<14;i++){const a=i/14*Math.PI*2+frame*.004;gPoly(cx,[[160,130],[160+Math.cos(a)*330,130+Math.sin(a)*330],[160+Math.cos(a+.2)*330,130+Math.sin(a+.2)*330]],'rgba(255,210,63,.07)')}drawFig(meLook(1),58,236,2.4);drawFig(duoLook(1),262,236,2.4);uTrophy(120,88+Math.round(Math.sin(frame*.08)*3),5,col);mT('Campeões!',160,42,52,ACC,'center',true)}
  else{mT(t.injured?'Lesão':'Eliminados',160,96,48,t.injured?RED:WHITE,'center',true);mT(ROUNDNA(Math.pow(2,idx)),160,140,22,MC.mut,'center')}
  const y=ch?256:180;mT(t.city,160,y,28,WHITE,'center',true);mTag(CATS[t.code].s,160,y+28,col);mCard(12,y+50,296,116);[[CATS[t.code].nat?'Pontos BPT':'Pontos','+'+(t.myPts||0),ACC],['Prêmio','+'+money$(t.prize||0),GRN],['Vitórias',String(t.won),WHITE]].forEach(([l,v,c],i)=>{mT(l,28,y+74+i*34,18,MC.mut);mT(v,292,y+74+i*34,22,c,'right',true)});
  if(!ch&&t.champ!==undefined)mT('Campeões: '+tcase(teamKeyName(t.champ)),160,y+188,16.5,MC.mut,'center');if(car.inj>0)mT('Lesão: '+car.inj+(car.inj>1?' semanas':' semana')+' fora',160,y+212,17,RED,'center');
  if(ch){mGo('COMPARTILHAR',446,{h:40,b:'b',i:-1});mGo('CONTINUAR',494);mFoot('Continuar','Compartilhar')}else{mGo('CONTINUAR',480);mFoot('Continuar')}},
crank(){
  const B=rkBpt,L_=B?bptList():indivRank(),br=car.circ==='BR';mHead('RANKING',B?null:'Dupla: '+myTeamPos()+'º de '+teamList().length,MC.mut,()=>{rkBpt=false;mode='career';uiFocus=null});
  if(br)[['Mundial',0],['BPT nacional',1]].forEach(([l,v],i)=>{const on=!!B===!!v;uiHit('tb'+i,12+i*150,50,146,30,()=>{if(!on)press('a')});mCard(12+i*150,50,146,30,on?MC.on:MC.low,on?ACC:null);mT(l,85+i*150,65,16,on?WHITE:MC.mut,'center')});
  const y0=br?88:54;for(let i=0;i<12;i++){const e=L_[rkOff+i];if(!e)break;const y=y0+i*35,me=B?e.k===-1:e.i===-1,par=!B&&e.i===car.partner,pos=rkOff+i+1;mCard(12,y,296,31,me?ACC:par?MC.on:MC.card,null,8);const c=me?MC.ink:WHITE;mT(String(pos),44,y+16,18,me?MC.ink:pos<=3?ACC:MC.mut,'right',true);mT(B?teamKeyName(e.k):me?myName():e.n,56,y+16,16.5,c,'left',false,176);mT(String(e.pts),298,y+16,16.5,me?MC.ink:MC.mut,'right')}
  const by=y0+12*35+4;[['up','Subir',12],['down','Descer',164]].forEach(([k,l,x])=>{uiHit('pg'+k,x,by,144,30,()=>{rkOff=clamp(rkOff+(k==='up'?-12:12),0,Math.max(0,L_.length-12));sfx.ui()});mCard(x,by,144,30,MC.on);mT(l,x+72,by+15,16,WHITE,'center')});
  if(B)mT('O top 5 pode ir para a gira',160,by+44,13.5,GRN,'center');else if(!br)mFoot(null,'Voltar')},
cpartner(){
  const L_=freeSorted(),pa=PL_(car.partner),r=myRank();mHead('PARCEIRO');mCard(12,54,296,104,MC.low);{const D=chapDuo(-1,1);cx.save();rr(14,56,84,100,9);cx.clip();drawFig(D[1],54,150,1.9);cx.restore()}
  mT(pa.n,102,74,20,WHITE,'left',true,130);mT((pa.age||'')+(pa.age?' anos':''),296,74,15,MC.mut,'right');starN(stars(pa.sk),102+11*(stars(pa.sk)-1)+5,96,ACC);mT('Química',102,118,14.5,MC.mut);mBar(166,114,130,8,car.chem,'#b05cff');mT('Confiança',102,140,14.5,MC.mut);const m=car.pmor??.7;mBar(166,136,130,8,m,m<.35?RED:m<.6?ACC:GRN);
  mT('Disponíveis para convidar',14,174,15.5,MC.mut);const h=Math.min(40,300/L_.length-5);L_.forEach((id,i)=>{const p=PL_(id),y=188+i*(h+5),need=reqRankFor(p.sk),ok=r<=need,on=mRow(i,12,y,296,h,p.n,need<999?'#'+need:'Livre',{pick:1,dis:!ok,vc:ok?GRN:RED,s:16.5});starN(stars(p.sk),236,y+h/2,on?MC.ink:ok?ACC:'#7079b8')});
  const p=PL_(L_[cur]);if(p){mT(STY[p.st].n,160,498,15,MC.mut,'center');const need=reqRankFor(p.sk),ok=r<=need;mGo(ok?'CONVIDAR':'Precisa ser top '+need,510,{h:36,dis:!ok,k:'inv'})}mFoot('Convidar','Voltar',562)},
cteam(){
  const v=car.rkView||0,rk=RKTS[v],own=car.rk.includes(v),sp=sponsor(),ct=car.contract;mHead('EQUIPE',money$(car.money),GRN);mCard(12,54,296,84,MC.low);mT('Patrocínio',26,72,14.5,MC.mut);mT(ct?ct.n:sp[1],26,98,25,WHITE,'left',true,150);mT(money$(salary())+' por mês',294,98,17,GRN,'right');if(ct&&ct.win)mT('+'+money$(ct.win)+' por vitória   +'+money$(ct.title)+' por título',26,123,14.5,BLU);
  mRow(0,12,150,296,56,'FISIOTERAPIA',car.physio===car.week?'Feita':'$1.500',{sub:'+30 de físico nesta semana',s:18});mRow(1,12,212,296,56,'TECNICO',car.coach?'SIM':'NAO',{sub:'Treino +50%, golpes mais baratos, $1.500 por mês',s:18});
  mRow(2,12,274,296,56,'RAQUETE',rk.n,{adj:1,sub:(Object.keys(rk.b).map(k=>({pre:'Precisão',for:'Força',top:'Por cima'}[k]+' +1')).join(', ')||'Sem bônus'),s:18});mRow(3,12,336,296,56,'DIFICULDADE',DIFF_N[car.diff??1],{adj:1,sub:'Só muda os rivais em quadra',s:18});
  if(car.rkEq===v)mT('Você está usando esta raquete',160,412,15.5,GRN,'center');else mGo(own?'EQUIPAR RAQUETE':'COMPRAR RAQUETE  '+money$(rk.c),400,{h:38,k:'rk',dis:!own&&car.money<rk.c,i:cur===2?2:-1,act:()=>{cur=2;press('a')}});mRow(4,12,450,296,42,'VOLTAR','');mFoot('Escolher','Voltar')},
ccal(){
  depthEnsure();const br=car.circ==='BR',C=calOf(car.circ),histOf=w=>(car.hist||[]).find(h=>h.w===w);mHead('AGENDA','Temporada '+car.season,br?GRN:BLU);
  [['Lista',0],['Mapa',1]].forEach(([l,v],i)=>{const on=!!calMap===!!v;uiHit('tb'+i,12+i*150,50,146,30,()=>{if(!on)press('a')});mCard(12+i*150,50,146,30,on?MC.on:MC.low,on?ACC:null);mT(l,85+i*150,65,16,on?WHITE:MC.mut,'center')});
  if(calMap){cx.save();cx.translate(12,-14);cx.scale(1.85,1.85);drawSeasonMap(cur);cx.restore()}
  else for(let w=0;w<SEASON_W;w++){const x=12+(w%2)*150,y=88+(w>>1)*38,e=C[w],cat=CATS[e[1]],now=w===car.week,past=w<car.week,on=w===cur,h=histOf(w);uiHit('w'+w,x,y,146,34,()=>{cur=w});mCard(x,y,146,34,on?ACC:now?MC.on:past?MC.low:MC.card,now&&!on?ACC:null,8);
    const c=on?MC.ink:past?'#7079b8':WHITE;mT(String(w+1),x+22,y+17,17,on?MC.ink:now?ACC:past?'#7079b8':MC.mut,'right',true);mT(e[0],x+30,y+11,14.5,c,'left',false,96);mT(cat.s,x+30,y+25,11.5,on?'#4a3c08':past?'#7079b8':cat.col);
    if(h){if(h.res==='CAMPEAO')uTrophy(x+124,y+8,1,ACC);else{cx.strokeStyle=on?MC.ink:RED;cx.lineWidth=2;cx.beginPath();cx.moveTo(x+128,y+13);cx.lineTo(x+136,y+21);cx.moveTo(x+136,y+13);cx.lineTo(x+128,y+21);cx.stroke()}}}
  const e=C[cur],h=histOf(cur),m=optsFor(car.circ,cur),o=m[0];mCard(12,474,296,72,MC.low);const cty=h?h.city:e[0];mT(cty,26,494,22,WHITE,'left',true,180);mTag(CATS[h?h.code:e[1]].s,298,494,CATS[h?h.code:e[1]].col,'right');
  if(h)mT(h.res==='CAMPEAO'?'Campeões!':h.res,26,520,16.5,h.res==='CAMPEAO'?ACC:MC.mut);else if(cur<car.week)mT('Não jogou',26,520,16.5,MC.mut);else{mT('Campeão leva '+o.cat.pts[0]+(o.cat.nat?' BPT':' pontos')+'   Viagem '+money$(o.cost),26,516,15,MC.mut);mT(m[1]?'Ou '+tcase(m[1].city):o.code==='MF'?'Só o top 8 do BPT':o.code==='FI'?'Só o top 8 de duplas':o.cat.req<99?'Só o top '+o.cat.req+' de duplas':'Aberto a todos',26,534,14.5,BLU)}
  mFoot(calMap?'Lista':'Mapa','Voltar',562)},
cnews(){carEnsure();mHead('NOTICIAS');let y=54;for(const n of car.news){const L_=mWrap(n.t,238,17),h=L_.length*21+16;if(y+h>540)break;mCard(12,y,296,h);mT('S'+n.w,24,y+18,17,ACC,'left',true);mLines(L_,60,y+18,17,WHITE,'left',21);y+=h+6}if(!car.news.length)mT('Nada por enquanto',160,200,20,MC.mut,'center');mFoot(null,'Voltar')},
cstats(){
  mHead('NUMEROS');const S=save.stats||{m:0,w:0,win:0,err:0,sv:0,svIn:0,shots:{}},pc=(a,c)=>c?Math.round(a/c*100)+'%':'-',pm=v=>S.m?(v/S.m).toFixed(1).replace('.',','):'-';
  [['Partidas',S.m],['Vitórias',pc(S.w,S.m)],['Títulos',save.titles]].forEach(([l,v],i)=>{mCard(12+i*100,54,96,84,MC.on);mT(String(v),60+i*100,86,36,ACC,'center',true);mT(l,60+i*100,118,15,WHITE,'center')});
  [['Winners por jogo',pm(S.win)],['Erros por jogo',pm(S.err)],['Erros não forçados por jogo',S.mt?((S.nf||0)/S.mt).toFixed(1).replace('.',','):'-'],['Primeiro saque dentro',pc(S.svIn,S.sv)],['Golpes no tempo',pc(S.tok,S.tm)],['Golpe preferido',favShot(S.shots)]].forEach(([l,v],i)=>{const y=150+i*50;mCard(12,y,296,44);mT(l,26,y+22,17,MC.mut);mT(String(v),294,y+22,20,WHITE,'right',true)});mT('Só conta o que você jogou em quadra.',160,466,15,MC.mut,'center');mFoot(null,'Voltar')},
cint(){
  if(!intv)return;const Q=INTV[intv.k];mHead('ENTREVISTA',null,null,false);mCard(12,54,296,122,MC.low,BLU);cx.save();cx.scale(3.5,3.5);drawReporter(5,18);cx.restore();para('"'+tcase(Q.q)+'"',204,92,180,20,WHITE,'center',25);
  if(!intv.done){Q.a.forEach((a,i)=>{const y=190+i*98,on=cur===i;uiHit('m'+i,12,y,296,88,()=>{cur=i;press('a')});mCard(12,y,296,88,on?ACC:MC.card);const L_=mWrap(a.t,262,19);mLines(L_,28,y+44-(L_.length-1)*11.5,19,on?MC.ink:WHITE,'left',23)});mFoot('Responder')}
  else{const n=para('"'+tcase(intv.done.t)+'"',160,212,270,21,ACC,'center',26),y=212+n*26+10;intv.done.out.forEach(([s,c],i)=>{mCard(12,y+i*42,296,36);mT(s,160,y+18+i*42,17,c,'center',false,280)});mGo('CONTINUAR',480);mFoot('Continuar')}},
csponsor(){
  mHead('PATROCINIO',null,null,false);mT('Escolha um contrato',14,62,17,MC.mut);(car.offer||[]).forEach((o,i)=>{const y=80+i*158,on=i===cur,c=on?MC.ink:WHITE,q=on?'#4a3c08':MC.mut;uiHit('m'+i,12,y,296,148,()=>{const w=cur===i;cur=i;if(w)press('a')});mCard(12,y,296,148,on?ACC:MC.card);mT(o.n,28,y+30,32,c,'left',true,264);mT(money$(o.fixed),28,y+72,26,on?MC.ink:GRN,'left',true);mT('fixo por mês',28,y+96,14.5,q);
    if(o.win){mT('+'+money$(o.win)+' por vitória',28,y+124,16,on?MC.ink:BLU);mT('+'+money$(o.title)+' por título',292,y+124,16,on?MC.ink:BLU,'right')}else mT('Sem bônus por resultado',28,y+124,16,q)});
  mT('Vale até a próxima renovação',160,420,15.5,MC.mut,'center');mGo('ASSINAR',446);mFoot('Assinar')},
cseason(){
  const r=myRank(),go=car.nextCirc==='EU',ret=car.age>=RETIRE_AGE&&car.age<FORCE_RETIRE,forc=car.age>=FORCE_RETIRE;gradM(0,0,320,230,'#2c3a8f',MC.bg);mT('Fim da temporada',160,34,18,MC.mut,'center');mT('Temporada '+car.season,160,66,40,WHITE,'center',true);mT('#'+r,160,132,72,ACC,'center',true);mT('no ranking mundial',160,180,17,WHITE,'center');
  const top=indivRank()[0];mCard(12,206,296,150);[['Pontos',String(car.myPts),WHITE],['Títulos no ano',String(car.seasonTitles),ACC],['Saldo',money$(car.money),GRN],car.bptFinal?['Ranking BPT',car.bptFinal+'º',GRN]:['Número 1',top.i===-1?myName():top.n,MC.mut]].forEach(([l,v,c],i)=>{mT(l,28,230+i*34,17.5,MC.mut);mT(v,292,230+i*34,19,c,'right',true,170)});
  if(car.giraMsg)mT(car.giraMsg,160,376,19,go?GRN:car.nextCirc==='BR'&&car.circ==='EU'?RED:WHITE,'center',true,296);mT(car.age+' anos. 35% dos pontos ficam para o próximo ano.',160,400,14.5,MC.mut,'center');mGo('COMPARTILHAR',416,{h:36,b:'b',i:-1});
  if(forc)mGo('APOSENTAR',462);else if(ret){mGo('CONTINUAR',458,{i:0});mGo('APOSENTAR',508,{i:1,h:36})}else mGo('NOVA TEMPORADA',462);if(!ret)mFoot('Continuar','Compartilhar')},
cretire(){
  gradM(0,0,320,250,'#5a3f08',MC.bg);const T_=car.trophies||[],mj=T_.filter(t=>t.c==='MA').length;mT('Fim de carreira',160,32,19,ACC,'center');uTrophy(120,52,5,ACC,!T_.length);mT(myName(),160,170,44,WHITE,'center',true);if(mj)mTag(mj+(mj>1?' Majors':' Major'),160,204,CATS.MA.col);
  mCard(12,224,296,190);[['Temporadas',car.season],['Idade',car.age],['Títulos',T_.length],['Melhor ranking',car.best<999?'#'+car.best:'-'],['Dinheiro',money$(car.money)]].forEach(([l,v],i)=>{mT(l,28,248+i*35,18,MC.mut);mT(String(v),292,248+i*35,21,WHITE,'right',true)});mGo('COMPARTILHAR',428,{h:40,b:'b',i:-1});mGo('VOLTAR AO MENU',478);mFoot('Menu','Compartilhar')},
result(){
  const win=twoP?true:resultW===0;const g=cx.createLinearGradient(0,56,0,250);g.addColorStop(0,MC.bg);g.addColorStop(.3,'rgba(11,16,52,.6)');g.addColorStop(1,'rgba(11,16,52,.97)');cx.fillStyle=g;cx.fillRect(0,0,320,576);uiNext=[];
  mT(twoP?'Fim de jogo':win?'Vitória!':'Derrota',160,112,58,win?ACC:RED,'center',true);if(kind==='car'&&oppPair)mT('contra '+tcase(oppPair.n),160,150,17,MC.mut,'center');mT(bo3?sets[0]+' a '+sets[1]:games[0]+' a '+games[1],160,186,44,WHITE,'center',true);if(bo3)mT('sets',160,216,15,MC.mut,'center');
  const L_=resLines.filter(Boolean),big=L_[0]||'';mT(L_.slice(0,2).map(tcase).join(L_.length>1&&/ (DO|DA)$/.test(L_[0])?' ':': ').replace(/: ([A-ZÀ-Ú])/,(m,c)=>': '+c.toLowerCase()),160,238,19,WHITE,'center',false,296);if(L_[2])mT(L_[2].replace(/(VEL|FOR|PRE|CIMA)\+/g,(m,k)=>({VEL:'Velocidade',FOR:'Força',PRE:'Precisão',CIMA:'Por cima'})[k]+' +').replace(/(\d) (?=[A-Z])/g,'$1, '),160,264,18,GRN,'center');
  const S=matchSummary();if(S){mCard(12,284,296,S.length*30+14);S.forEach(([l,v],i)=>{mT(l,26,306+i*30,16.5,MC.mut);mT(v,294,306+i*30,17,i===0?GRN:i===4?ACC:WHITE,'right')})}mGo('CONTINUAR',476);mFoot('Continuar')},
setup(){
  Rh(0,0,320,576,'rgba(11,16,52,.45)');mCard(12,150,296,252,'rgba(18,26,74,.97)',null,18);mT('Como prefere jogar?',160,182,28,WHITE,'center',true);mRow(0,24,210,272,60,'CAMERA',save.opts.cam?'Atrás da quadra':'Aérea',{adj:1});mT('Dá para mudar depois em Opções.',160,294,15.5,MC.mut,'center');mGo('COMECAR',322,{i:1,x:24,w:272});mFoot('Mudar')},
};
function gradM(x,y,w,h,a,c){const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,c);cx.fillStyle=g;cx.fillRect(x,y,w,h)}
function drawPauseM(){
  Rh(0,0,320,576,'rgba(11,16,52,.72)');mCard(24,150,272,268,MC.low,null,18);mT('Pausa',160,186,38,ACC,'center',true);const o=save.opts;
  [['CONTINUAR',''],['CAMERA',o.cam?'Atrás':'Aérea'],['SOM',o.sound?'SIM':'NAO'],['SAIR DA PARTIDA','']].forEach(([l,v],i)=>{const c=cur;cur=pauseCur;mRow(i,38,214+i*48,244,42,l,v,{act:()=>{cur=c;pauseCur=i;press('a')}});cur=c})}
/* ---- encaixe no desenho e no toque ---- */
const _innerM=renderInner;
renderInner=function(){
  if(mode==='game'&&paused){paused=false;const cf=camFr;camFr=frame;try{_innerM()}finally{paused=true;camFr=cf}mOver=true;try{hi(()=>{uiBegin();drawPauseM();uiEnd()})}finally{mOver=false}return}
  const f=MD[mode];if(!f||mode==='cint'&&!intv||false)return _innerM();
  if(mode==='title'||mode==='setup'){camBegin();drawArena();drawWorld()}else if(mode==='result'){drawArena();drawWorld()}else R(0,0,CW,CH,MC.bg);
  hi(()=>{uiBegin();f();uiEnd()})};
const _updM=update;
update=function(){const m=mode,pz=paused;_updM();if(sharing||mode!==m||paused!==pz)return;if(tapQ&&(MD[mode]||mode==='game'&&paused))uiTap()};
/* ---- semana: a tela principal da carreira ---- */
const mFigBox=(p,x,y,w,h,s)=>{cx.save();rr(x,y,w,h,Math.min(12,h/2));cx.clip();Rh(x,y,w,h,'#2a58cf');drawFig(p,x+w/2,y+h*1.72,s);cx.restore()};
drawTabWeek=function(){
  const o=weekOpts(),Wk=weekInfo(),cat=Wk.cat,el=eligible(),br=car.circ==='BR',inj=car.inj>0;
  mFigBox(meLook(1),12,8,38,38,1.35);mT(save.me.name||'Atleta',58,19,23,WHITE,'left',true,130);mT('Temporada '+car.season+', semana '+(car.week+1)+' de '+SEASON_W,58,39,13.5,MC.mut);
  mT(money$(car.money),308,18,19,GRN,'right',true);mT((br?'BPT '+bptPos():'Dupla '+myTeamPos())+'º   Mundo '+myRank()+'º',308,39,13.5,MC.mut,'right');
  mCard(8,54,304,232,MC.card);cx.save();rr(8,54,304,232,11);cx.clip();cx.imageSmoothingEnabled=false;cx.drawImage(sceneCanvas(Wk.city),0,6,144,74,8,54,304,156);const g=cx.createLinearGradient(0,118,0,212);g.addColorStop(0,'rgba(24,33,92,0)');g.addColorStop(1,MC.card);cx.fillStyle=g;cx.fillRect(8,118,304,94);cx.restore();
  const tw=mTag(cat.s,18,72,cat.col,'left');if(bossHere(Wk))mTag('Chefe',26+tw,72,RED,'left');
  if(o.length>1){const f=uiHit('opt',216,58,88,28,()=>{car.pick=((car.pick||0)+1)%o.length;store()});rr(216,60,88,24,12);cx.fillStyle='rgba(11,16,52,.85)';cx.fill();mChev(228,72,-1,ACC);mChev(292,72,1,ACC);mT('Opção '+((car.pick||0)+1)+'/'+o.length,260,72,13.5,WHITE,'center');if(f)uFocus(216,60,88,24)}
  const z=prizeNow();if(z){const L_=[z.id,z.city].filter(Boolean),w=L_.length*34+10,x=304-w,f=uiHit('pz',x,136,w,46,()=>{mode='cpz';uiFocus=null});mCard(x,136,w,46,'rgba(11,16,52,.86)',RAR[ITM[z.city||z.id].r][1],9);L_.forEach((id,i)=>{if(owns(id))cx.globalAlpha=.45;itemIcon(ITM[id],x+10+i*34,147,1);cx.globalAlpha=1});if(f)uFocus(x,136,w,46)}
  cx.lineJoin='round';cx.font=FM8(33);cx.strokeStyle=MC.card;cx.lineWidth=6;cx.textAlign='left';const cn=tcase(Wk.city),k=Math.min(1,196/cx.measureText(cn).width);cx.save();cx.translate(18,184);cx.scale(k,1);cx.strokeText(cn,0,0);cx.fillStyle=WHITE;cx.fillText(cn,0,0);cx.restore();
  const req=Wk.code==='MF'?(el?'Classificado!':'Só o top 8 do BPT'):cat.nat?'Aberto a todos':Wk.code==='FI'?(el?'Classificado!':'Só o top 8 de duplas'):(car.pick||0)===0&&car.wc===car.week?'Convite!':cat.req<99?'Top '+cat.req+' de duplas':'Aberto';
  mT('Campeão: '+cat.pts[0]+(cat.nat?' BPT':' pontos'),18,204,15.5,ACC);mT('Viagem '+money$(Wk.cost),302,204,15.5,Wk.far?ACC:MC.mut,'right');mT(cat.size+' duplas',18,223,14.5,MC.mut);mT(req,302,223,14.5,el?MC.mut:RED,'right');
  uBtn(16,238,148,40,inj?'LESAO':'JOGAR',inj||!el?'#4a4a6a':ACC,uiHit('play',16,238,148,40,()=>careerAct('play')),'play');uBtn(170,238,68,40,'TREINO',MC.on,uiHit('train',170,238,68,40,()=>careerAct('train')));uBtn(244,238,60,40,'FOLGA',MC.on,uiHit('rest',244,238,60,40,()=>careerAct('rest')));
  const m=(x,l,v,c)=>{mCard(x,292,98,40,MC.low,null,9);mT(l,x+10,304,13.5,MC.mut);mBar(x+10,317,78,7,v,c)};m(8,inj?'Lesão: '+car.inj+' sem.':'Físico '+Math.round(car.cond),car.cond/100,car.cond<35?RED:car.cond<65?ACC:GRN);m(111,'Felicidade',happy()/100,'#ff7ab0');m(214,'Química',car.chem,'#b05cff');
  const C=car.chap;if(C){const n=C.n,f=uiHit('cap',8,338,304,30,openChap);mCard(8,338,304,30,MC.card,null,9);if(n>5)mT('Lenda: 5 capítulos concluídos',20,353,15,ACC);else{mT('Capítulo '+n+': '+tcase(CHAP[n].n),20,353,15,ACC);const G_=CHAP[n].g;G_.forEach((g,i)=>{cx.beginPath();cx.arc(286-(G_.length-i)*15,353,5,0,7);cx.fillStyle=C.g[g[0]]?GRN:'#3a49a8';cx.fill()})}mChev(299,353,1,MC.mut);if(f)uFocus(8,338,304,30)}
  [['cal','AGENDA',()=>{mode='ccal';cur=Math.min(car.week,SEASON_W-1)}],['rank','RANKING',()=>{mode='crank';rkBpt=br;rkOff=rkBpt?Math.max(0,bptPos()-8):Math.max(0,myRank()-8)}],['pair','DUPLA',()=>{mode='cpartner';cur=0}],['team','EQUIPE',()=>{mode='cteam';cur=0}],['evo','EVOLUCAO',()=>openSkills()],['news','NOTICIAS',()=>{uiRet='career';mode='cnews'}]].forEach(([ic,lab,fn],i)=>{const x=8+(i%3)*103,y=374+Math.floor(i/3)*55,f=uiHit('t'+lab,x,y,98,50,fn);mCard(x,y,98,50);uIcon(ic,x+37,y+4,1.5);mT(lab,x+49,y+40,14.5,WHITE,'center');if(lab==='EVOLUCAO'){const n=pendPerks()+pendLearn();if(n)badge(x+76,y+5,n)}if(f)uFocus(x,y,98,50)});
  carEnsure();const msg=car.msg||(car.news[0]&&car.news[0].t)||'';mT(msg,160,494,14.5,BLU,'center',false,300)};
/* barra de abas da carreira */
drawTabBar=function(){
  const y=506;Rh(0,y,320,70,'#0f1748');TABS.forEach(([ic,lab],i)=>{const x=i*80,on=i===carTab,f=uiHit('tab'+i,x,y,80,70,()=>{carTab=i;uiFocus=null});if(on){rr(x+14,y+7,52,34,17);cx.fillStyle=ACC;cx.fill()}cx.globalAlpha=on?1:.6;uIcon(ic,x+27,y+11,1.5);cx.globalAlpha=1;mT(lab,x+40,y+53,14,on?WHITE:MC.mut,'center');if(f)uFocus(x+3,y+3,74,62)})};

/* ---------- partida: placar, avisos e placas com a mesma letra ---------- */
function adTexts(){hi(()=>{cx.textAlign='center';cx.textBaseline='alphabetic';for(const c of[getBg(),getCourt()])for(const[s,x,y,h,col,w]of c._ads||[]){cx.font=FM8(h);cx.fillStyle=col;cx.fillText(s,x,y+h*.35,w)}})}
const PMN={AUTO:'Auto',REDE:'Rede',FUNDO:'Fundo'};
drawHUDHD=function(){
  if(kind==='train'){drawTrainHUD();return}
  hi(()=>{
    Rh(0,0,320,64,MC.bg);
    const lab=ptsLabels(),tag=kind==='car'&&car&&car.tour?car.tour:null,X=8,W_=228;
    [0,1].forEach(t=>{const y=5+t*28,srv=serveTeam===t;mCard(X,y,W_,25,srv?MC.on:MC.card,null,7);rr(X+6,y+5,4,15,2);cx.fillStyle=teamCol(P[t*2]);cx.fill();
      mT(teamName(t),X+17,y+13,16.5,WHITE,'left',false,bo3?96:118);const xg=X+W_-62;
      if(srv){cx.beginPath();cx.arc(xg-(bo3?34:12),y+12.5,4,0,7);cx.fillStyle='#dfff3a';cx.fill()}
      if(bo3)mT(String(sets[t]),xg-12,y+13,16,MC.mut,'center');mT(String(games[t]),xg+11,y+13,18,WHITE,'center');
      rr(X+W_-36,y,36,25,7);cx.fillStyle=ACC;cx.fill();mT(lab[t],X+W_-18,y+13,20,MC.ink,'center',true)});
    const px_=X+W_+6,pw=312-px_;mCard(px_,5,pw,53,MC.low,null,7);const cxp=px_+pw/2,on=P[1].lblT>0;
    if(tag){mT(CATS[tag.code].s,cxp,16,13,CATS[tag.code].col,'center',false,pw-8);mT(({2:'Final',4:'Semifinal',8:'Quartas',16:'Oitavas',32:'1ª rodada'})[tag.cur.length]||'',cxp,31,14,WHITE,'center',false,pw-8);mT('Dupla: '+(PMN[partnerMode[0]]||partnerMode[0]),cxp,47,12.5,on?ACC:MC.mut,'center',false,pw-8)}
    else if(kind==='2p'){mT('J1 '+(PMN[partnerMode[0]]||''),cxp,20,14,on?ACC:MC.mut,'center');mT('J2 '+(PMN[partnerMode[1]]||''),cxp,43,14,P[2].lblT>0?ACC:MC.mut,'center')}
    else{mT('Parceiro',cxp,21,13,MC.mut,'center');mT(PMN[partnerMode[0]]||partnerMode[0],cxp,41,18,on?ACC:WHITE,'center')}
    if(pressure&&(st==='serve'||st==='play')&&(frame>>4)%2)mTag(pressure,160,78,'#ff7a6a');
  })};
banner=function(a,c,ac=ACC){hi(()=>{cx.font=FM8(38);const w=Math.min(300,Math.max(190,cx.measureText(tcase(a)).width+44));cx.font=FM6(18);const w2=Math.min(300,Math.max(w,c?cx.measureText(tcase(c)).width+36:0)),h=c?84:56;mCard(160-w2/2,250,w2,h,'rgba(11,16,52,.93)',null,16);mT(a,160,280,38,ac,'center',true,w2-24);if(c)mT(String(c).replace(/(\d+|AD) ?- ?(\d+|AD)/,'$1 a $2'),160,314,18,WHITE,'center',false,w2-20)})};
drawTip=function(){if(!tipNow)return;const L_=TIPS_CTX[tipNow.k];hi(()=>{mCard(20,72,280,58,'rgba(11,16,52,.93)',null,13);mT(L_[0],160,90,18,WHITE,'center',false,262);mT(L_[1],160,113,18,ACC,'center',false,262)})};
function drawReplayBar(){hi(()=>{Rh(0,560,320,16,MC.bg);mCard(8,72,92,28,'rgba(11,16,52,.93)',null,9);if(Math.floor(frame/20)%2){cx.beginPath();cx.arc(23,86,5,0,7);cx.fillStyle=RED;cx.fill()}mT('REPLAY',36,86,17,WHITE);mCard(228,72,84,28,'rgba(11,16,52,.93)',null,9);cx.beginPath();cx.arc(244,86,8,0,7);cx.fillStyle=ACC;cx.fill();mT(LIT+'A',244,86,12,MC.ink,'center',true);mT('Pular',258,86,15,WHITE)})}
drawTrainHUD=function(){hi(()=>{
  Rh(0,0,320,64,MC.bg);let a,b_,c,cc=GRN;if(careerDrill){a='Treino: '+tcase(DRILLS[careerDrill.i].n);b_='Bola '+Math.min(careerDrill.balls+1,8)+' de 8';c=careerDrill.hits+(careerDrill.hits===1?' acerto':' acertos')}
  else if(trainCur){a=tcase(trainCur.t);b_='Escola de padel';c=train.hits+' de '+trainCur.n}else{a='Treino: '+tcase(FREE_N[train.ft]);b_=train.miss+(train.miss===1?' erro':' erros');c=train.hits+(train.hits===1?' acerto':' acertos')}
  mT(a,14,22,24,ACC,'left',true,200);mT(b_,14,47,16,MC.mut);mT(c,306,32,24,cc,'right',true);
  if(trainCur&&train.intro>0&&!paused){train.intro--;const L_=mWrap(trainCur.l.join(' '),260,18);mCard(16,72,288,L_.length*23+18,'rgba(11,16,52,.94)',null,13);mLines(L_,160,92,18,WHITE,'center',23)}})};
drawChangeEnds=function(){hi(()=>{
  const ht=habTip(),h=ht?170:142;mCard(20,196,280,h,'rgba(11,16,52,.95)',null,18);mT('TROCA DE LADO',160,226,30,ACC,'center',true);
  [0,1].forEach(t=>{const y=250+t*40;mCard(34,y,252,34,MC.card,null,8);rr(42,y+8,4,18,2);cx.fillStyle=teamCol(P[t*2]);cx.fill();mT(teamName(t),56,y+17,18,WHITE,'left',false,150);if(bo3)mT(String(sets[t]),236,y+17,18,MC.mut,'center');mT(String(games[t]),268,y+17,24,WHITE,'center',true)});if(ht)mT(ht,160,346,15.5,BLU,'center',false,260)})};
