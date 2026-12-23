# 素の声を -2半音だけ下げて、⚙ 声の見本 に並べる音を作る（見本3の作り方そのまま。1回だけ加工・mp3 も1回だけ）
#   python3 仕上げ.py   … 音/6_*〜10_* を作る（並べ方は 一覧.json に手で書く）
#   直したのは2つだけ: ①高さを読む上限を 600→800Hz（語尾が600Hzを超えると、そこだけ1オクターブ落ちていた）②「少し休もっか」の語尾
import os,sys,json,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import importlib;K=importlib.import_module('抑揚を直す')
from parselmouth.praat import call
下げ=-2.0
def 下げる(s,上げ=None,のばす=None):  # 上げ=(始まり秒, 終わり秒, 半音): 語尾だけ、なめらかに足す。のばす=(始まり秒, 終わり秒, 倍): そこの母音だけ長くする（「か」→「かぁ」）
    M=call(s,'To Manipulation',.01,75,800);P=call(M,'Extract pitch tier')
    call(P,'Formula',f'self*2^({下げ}/12)')
    if 上げ:
        a,b,h=上げ;call(P,'Formula',f'if x>{a} then self*2^(({h}*(min(1,(x-{a})/({b}-{a})))^1.5)/12) else self fi')
    call([P,M],'Replace pitch tier')
    if のばす:
        a,b,k=のばす;D=call('Create DurationTier','d',0,s.duration)
        for t,v in((a-.02,1),(a,k),(b,k),(b+.02,1)): call(D,'Add point',t,v)
        call([D,M],'Replace duration tier')
    return call(M,'Get resynthesis (overlap-add)')
if __name__=='__main__':
    文=['ふふ、ケンジ。今日もよく来たね。','なに見てるの？お姉さんに見とれちゃった？','がんばりすぎてない？少し休もっか？']
    # 12-24 けんじ「もう少し語尾あげられる？」「休もっかぁ？ とか」: 7=その2（くらべる元）8=もっと上げる 9=かぁ 10=かぁ＋もっと上げる
    案={6:('1_3_2',None,None),7:('3_3_2',(1.26,1.39,3.0),None),8:('3_3_2',(1.27,1.41,6.1),None),9:('3_3_2',(1.31,1.42,4.3),(1.28,1.40,2.2)),10:('3_3_2',(1.31,1.42,6.8),(1.28,1.40,2.2))}
    for i in(1,2,3):
        for k in(1,2):
            if (i,k)!=(3,2): K.書く(下げる(K.読む(f'{H}/素/3_{i}_{k}.mp3')),f'{H}/音/6_{i}_{k}.mp3')
    for n,(f,上,の) in 案.items(): K.書く(下げる(K.読む(f'{H}/素/{f}.mp3'),上,の),f'{H}/音/{n}_3_2.mp3')
