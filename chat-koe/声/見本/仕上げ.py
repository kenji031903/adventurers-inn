# 素の声を -2半音だけ下げて、⚙ 声の見本 に並べる（見本3の作り方そのまま。1回だけ加工・mp3 も1回だけ）
#   python3 仕上げ.py   … 音/6_*・音/7_* と 一覧.json を作る
#   直したのは2つだけ: ①高さを読む上限を 600→800Hz（語尾が600Hzを超えると、そこだけ1オクターブ落ちていた）②「少し休もっか」の語尾
import os,sys,json,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import importlib;K=importlib.import_module('抑揚を直す')
from parselmouth.praat import call
下げ=-2.0
def 下げる(s,上げ=None):  # 上げ=(始まり秒, 終わり秒, 半音): 語尾だけ、なめらかに足す
    M=call(s,'To Manipulation',.01,75,800);P=call(M,'Extract pitch tier')
    call(P,'Formula',f'self*2^({下げ}/12)')
    if 上げ:
        a,b,h=上げ;call(P,'Formula',f'if x>{a} then self*2^(({h}*(min(1,(x-{a})/({b}-{a})))^1.5)/12) else self fi')
    call([P,M],'Replace pitch tier');return call(M,'Get resynthesis (overlap-add)')
if __name__=='__main__':
    文=['ふふ、ケンジ。今日もよく来たね。','なに見てるの？お姉さんに見とれちゃった？','がんばりすぎてない？少し休もっか？']
    案={6:('1_3_2',None),7:('3_3_2',(1.26,1.39,3.0))}
    for i in(1,2,3):
        for k in(1,2):
            if (i,k)!=(3,2): K.書く(下げる(K.読む(f'{H}/素/3_{i}_{k}.mp3')),f'{H}/音/6_{i}_{k}.mp3')
    for n,(f,上) in 案.items(): K.書く(下げる(K.読む(f'{H}/素/{f}.mp3'),上),f'{H}/音/{n}_3_2.mp3')
    列=lambda n,i:[f'音/3_{i}_1.mp3',f'音/3_{i}_2.mp3'] if n==3 else [f'音/6_{i}_1.mp3',f'音/{n if i==3 else 6}_{i}_2.mp3']
    見本=[{'名':'見本3 元のまま','ちがい':'ケンジが気に入った声。何も変えていないよ。','音':[{'文':文[2],'列':列(3,3)}]},
     {'名':'休もっか⤴ その1','ちがい':'もともと語尾が上がっている読み方に替えたよ。語尾はいじっていないよ。','音':[{'文':文[2],'列':列(6,3)}]},
     {'名':'休もっか⤴ その2','ちがい':'見本3の読み方のまま、最後の「か」だけ少し上げたよ。','音':[{'文':文[2],'列':列(7,3)}]},
     {'名':'ほかのセリフ','ちがい':'見本3のまま。「見とれちゃった？」の最後の、声が落ちる乱れだけ取ったよ。','音':[{'文':文[i-1],'列':列(6,i)} for i in(1,2)]}]
    json.dump({'見本':見本},open(H+'/一覧.json','w'),ensure_ascii=False,indent=1)
