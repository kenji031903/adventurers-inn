p='chat-koe/試し/メニューの試し.js'; s=open(p,encoding='utf8').read()
o="門.共[k] = v; 門.書++;"; assert s.count(o)==1
s=s.replace(o,"{ const A = (x && x.値) || {}, B = v.値 || {}; console.log('書 ' + new Date().toISOString().slice(14, 23) + ' ' + k + ' ' + Object.keys(B).filter(z => JSON.stringify(A[z]) !== JSON.stringify(B[z])).map(z => z + '=' + JSON.stringify(B[z]).slice(0, 90)).join(' | ').slice(0, 500)); } "+o)
open(p,'w',encoding='utf8').write(s)
