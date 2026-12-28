/* ---------- tela: o jogo ocupa o maior espaço possível, com os controles embaixo (ou dos lados, deitado) ---------- */
const landQ=()=>matchMedia('(orientation:landscape) and (max-height:560px)').matches;
function fitCanvas(){
  try{
    const g=document.querySelector('.gba'),bz=document.querySelector('.bezel');
    let w,h;
    if(landQ()){h=g.clientHeight-8;const side=document.querySelector('.dpad').getBoundingClientRect().width;w=g.clientWidth-2*Math.max(side,140)-40}
    else{w=bz.clientWidth;h=bz.clientHeight}
    const s=Math.max(.5,Math.min(w/160,h/288));
    cv.style.width=Math.floor(160*s)+'px';cv.style.height=Math.floor(288*s)+'px';
  }catch(_){}
}
function applyScreen(){save.opts.full=true;try{document.body.classList.add('full')}catch(_){}requestAnimationFrame(fitCanvas)}
/* PARCEIRO e PAUSA só aparecem durante a partida */
let inGm=null;function gameBtns(){const v=mode==='game'&&!paused;if(v!==inGm){inGm=v;try{document.body.classList.toggle('ingame',v)}catch(_){}}}
addEventListener('resize',()=>requestAnimationFrame(fitCanvas));
addEventListener('orientationchange',()=>setTimeout(fitCanvas,250));
