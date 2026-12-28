#!/usr/bin/env python3
"""Junta src/*.js num único script e gera:
   index.html            (GitHub Pages / app instalável)
   dist/padel.html       (versão de página única, sem instalação nem offline)
Uso: python3 tools/build.py"""
import glob,os,base64
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
game=''.join(open(f).read() for f in sorted(glob.glob(os.path.join(root,'src','*.js'))))
def build(tpl,out):
    t=open(os.path.join(root,'shell',tpl)).read()
    assert '/*@GAME@*/' in t
    for k,f in (('@F600@','600-normal'),('@F800@','800-italic')):
        t=t.replace(k,base64.b64encode(open(os.path.join(root,'shell','fonts',f'barlow-condensed-latin-{f}.woff2'),'rb').read()).decode())
    os.makedirs(os.path.dirname(os.path.join(root,out)) or root,exist_ok=True)
    open(os.path.join(root,out),'w').write(t.replace('/*@GAME@*/',game.rstrip('\n')))
build('index.template.html','index.html')
build('artifact.template.html','dist/padel.html')
print('ok:',len(game.splitlines()),'linhas de jogo')
