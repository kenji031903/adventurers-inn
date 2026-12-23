# 「休もっか」の語尾: 今の声（本物の 声/セツナ の2片目）の「もっか」の高さの線と「か」の長さだけを書き直す（声の質・ほかの所は今のまま。12-24 けんじのイメージ）
#   python3 休もっか.py   … 音/13_3_2（か〜↗ なめらか: 「か」を少しのばし、終わりの方だけゆっくり上げる）
#   音/14_3_2・15_3_2 は、読ませる字を「休もっかー？」「休もっかぁ？」に替えて けんじのパソコンが作った音そのまま（高さはいじっていない）
import os,sys,json,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);sys.dont_write_bytecode=True
import importlib;K=importlib.import_module('抑揚を直す')
from parselmouth.praat import call
元=H+'/../'+json.load(open(H+'/../目録.json'))['声']['セツナ']['がんばりすぎてない？ 少し休もっか'][1]
# 線 = (でき上がりの秒, Hz)。1.05 までは今の声の線のまま。のばす = (元の始まり秒, 元の終わり秒, 倍): 「か」の母音のまん中だけ
案={13:{'線':[(1.05,407),(1.14,438),(1.23,470),(1.34,462),(1.43,446),(1.50,443),(1.57,456),(1.63,484),(1.69,530),(1.74,562)],'のばす':(1.38,1.47,3.0)}}
s=K.読む(元);ts,f=K.高さ(s);揺=K.細かい揺れ(ts,f)
for n,A in 案.items():
    出の秒=lambda t:t
    if A['のばす']:
        a,b,k=A['のばす'];出の秒=lambda t:t+(k-1)*np.clip(t-a,0,b-a)
    新=400*2**((K.山なり(出の秒(ts),[(t,12*np.log2(h/400)) for t,h in A['線']])+.4*揺)/12)
    w=np.clip((ts-1.05)/.03,0,1);出=np.where(f>0,np.exp((1-w)*np.log(np.maximum(f,1))+w*np.log(新)),0)
    M=call(s,'To Manipulation',.005,100,800);P=call('Create PitchTier','p',0,s.duration)
    for t,h in zip(ts[f>0],出[f>0]): call(P,'Add point',float(t),float(h))
    call([P,M],'Replace pitch tier')
    if A['のばす']:
        D=call('Create DurationTier','d',0,s.duration)
        for t,v in((a-.0001,1),(a,k),(b,k),(b+.0001,1)): call(D,'Add point',t,v)
        call([D,M],'Replace duration tier')
    r=call(M,'Get resynthesis (overlap-add)')
    if A['のばす']: # のばした終わりが すぐ消えないよう、終わりの小さくなり方を ゆるめる（最大 +5dB）
        x=r.values.copy();t=r.xs();x*=10**(5*np.clip((t-1.55)/.12,0,1)*np.clip((1.80-t)/.05,0,1)/20);r=type(r)(x,r.sampling_frequency)
    K.書く(r,f'{H}/音/{n}_3_2.mp3')
