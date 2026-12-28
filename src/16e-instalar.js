/* ---------- sugestão de instalar na Tela de Início ----------
   Só no site (não no link de teste nem com o jogo já instalado). iPhone: passo a passo; Android/Chrome: botão do navegador. */
let instEvt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e});
addEventListener('appinstalled',()=>{instEvt=null;instDone=true});
let instDone=false;
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
function canInstall(){try{return !instDone&&!window.NO_DL&&!matchMedia('(display-mode:standalone)').matches&&!matchMedia('(display-mode:fullscreen)').matches&&!navigator.standalone&&(!!instEvt||isIOS()||/Android/.test(navigator.userAgent))}catch(_){return false}}
const SHARE_SVG='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.500 12 3l4 3.500M7 10H5v11h14V10h-2"/></svg>',PLUS_SVG='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
function openInstall(){
  let ov=document.getElementById('instOv');if(!ov){ov=document.createElement('div');ov.id='instOv';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Adicionar à Tela de Início');document.body.appendChild(ov)}
  const has=save.slots.some(Boolean),ios=isIOS(),steps=ios?[[SHARE_SVG,'Toque em <b>Compartilhar</b> no navegador. No Safari, pode estar dentro do botão <b>•••</b>.'],[PLUS_SVG,'Escolha <b>Adicionar à Tela de Início</b>. Se não aparecer, role a lista ou toque em Ver mais.'],['✓','Toque em <b>Adicionar</b> e abra o jogo pelo ícone novo.']]
    :[['⋮','Abra o menu do navegador.'],[PLUS_SVG,'Escolha <b>Adicionar à tela inicial</b> ou <b>Instalar app</b>.'],['✓','Confirme e abra o jogo pelo ícone novo.']];
  ov.innerHTML='<div class="in-box"><img src="icons/icon-192.png" alt="" width="72" height="72"><h3>Jogue pelo ícone</h3><p>Na Tela de Início o jogo abre em tela cheia, sem as barras do navegador, e funciona sem internet.</p>'
    +(instEvt?'':'<ol>'+steps.map(s=>'<li><i>'+s[0]+'</i><span>'+s[1]+'</span></li>').join('')+'</ol>')
    +(has&&ios?'<p class="in-w">O jogo instalado começa com progresso próprio. Para levar suas carreiras, exporte em Opções, Backup do progresso, e restaure lá.</p>':!has&&ios?'<p class="in-w">Faça isso antes de criar sua carreira: o progresso do ícone fica separado do navegador.</p>':'')
    +'<div class="sh-row">'+(instEvt?'<button id="inGo" class="ok">Instalar</button><button id="inX">Agora não</button>':'<button id="inX" class="ok">Entendi</button>')+'</div></div>';
  ov.hidden=false;sharing=true;const close=()=>{ov.hidden=true;sharing=false;tapQ=null};
  document.getElementById('inX').onclick=close;const g=document.getElementById('inGo');
  if(g)g.onclick=()=>{const e=instEvt;close();if(e){e.prompt();e.userChoice&&e.userChoice.then(c=>{if(c.outcome==='accepted')instDone=true;instEvt=null}).catch(()=>{})}};
}
/* aparece sozinha uma vez, ao chegar no menu pela primeira vez; depois fica só o atalho no menu */
let instT=0;function instAuto(){if(mode!=='title'||save.instSeen||firstRun&&!save.setupDone||!canInstall()){instT=0;return}if(++instT>50){save.instSeen=1;store();openInstall()}}
const _updInst=update;update=function(){_updInst();if(!sharing)instAuto()};
