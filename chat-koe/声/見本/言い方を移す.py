# 人が言った録音から「高さの動き」と「間」だけを キャラの声に移す（声の質は使わない・録音は残さない）
#   python3 言い方を移す.py 録音.(m4a|webm|wav|mp3) 素/3_1_1.mp3 出す.mp3 [真ん中の高さHz=360] [高さの強さ=1.0] [間の強さ=1.0]
import sys,os,numpy as np,importlib
from parselmouth.praat import call
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));K=importlib.import_module('抑揚を直す')
def 特徴(s):
    m=s.to_mfcc(number_of_coefficients=12,window_length=.025,time_step=.01).to_array();e=s.to_intensity(minimum_pitch=100,time_step=.01)
    t=np.arange(m.shape[1])*.01+.0175;i=np.interp(t,e.xs(),e.values[0]);x=m[1:].copy();音=i>i.max()-35
    x=(x-x[:,音].mean(1,keepdims=True))/(x[:,音].std(1,keepdims=True)+1e-9);x[:,~音]=0
    d=np.gradient(x,axis=1);return t,np.vstack([x,d*2,(np.clip(i-i.max(),-45,0)/8)[None]]).T,音
def 切る(s):  # 前後の無音を落とす
    t,_,音=特徴(s);v=t[音];return max(0,v[0]-.03),min(s.duration,v[-1]+.03)
def 合わせる(A,B):  # A(キャラ)の各こまが B(人)のどこか
    C=np.sqrt(((A[:,None]-B[None])**2).sum(2));n,m=C.shape;D=np.full((n+1,m+1),np.inf);D[0,0]=0;P=np.zeros((n+1,m+1),int)
    for i in range(1,n+1):
        for j in range(1,m+1):
            c=(D[i-1,j-1],D[i-1,j]+.5*C[i-1,j-1],D[i,j-1]+.5*C[i-1,j-1]);k=int(np.argmin(c));D[i,j]=c[k]+C[i-1,j-1];P[i,j]=k
    i,j=n,m;道=[]
    while i and j: 道.append((i-1,j-1));k=P[i,j];i-=k!=2;j-=k!=1
    道=np.array(道[::-1]);return np.array([道[道[:,0]==k,1].mean() for k in range(n)]),D[n,m]/(n+m)
def 移す(人,声,真ん中=360,高さ強=1.0,間強=1.0):
    a0,a1=切る(声);b0,b1=切る(人);A=声.extract_part(a0,a1);B=人.extract_part(b0,b1)
    ta,FA,_=特徴(A);tb,FB,_=特徴(B);j,違い=合わせる(FA,FB);先=np.interp(j,np.arange(len(tb)),tb)
    g=np.hanning(13);g/=g.sum();先=np.convolve(np.pad(先,6,'edge'),g,'valid');先=np.maximum.accumulate(先)
    p=B.to_pitch_ac(time_step=.005,pitch_floor=70,pitch_ceiling=600);tp,f=p.xs(),p.selected_array['frequency'];v=f>0
    y=12*np.log2(f[v]);y=y-np.median(y);y=np.clip(np.convolve(np.pad(y,2,'edge'),np.ones(5)/5,'valid'),-10,12)*高さ強
    ts,fa=K.高さ(声);有=fa>0;u=np.interp(np.clip(ts-a0,ta[0],ta[-1]),ta,先);新=真ん中*2**((np.interp(u,tp[v],y)+.6*K.細かい揺れ(ts,fa))/12)
    M=call(声,'To Manipulation',.005,100,750);P=call('Create PitchTier','p',0,声.duration)
    for t,h in zip(ts[有],新[有]): call(P,'Add point',float(t),float(h))
    R=call('Create DurationTier','d',0,声.duration);比=np.clip(np.gradient(先,ta),.5,2.0)**間強
    call(R,'Add point',max(0,a0-.001),1.0)
    for t,r in zip(ta[::3],比[::3]): call(R,'Add point',float(t+a0),float(r))
    call(R,'Add point',float(min(a1+.001,声.duration)),1.0)
    call([P,M],'Replace pitch tier');call([R,M],'Replace duration tier');return call(M,'Get resynthesis (overlap-add)'),違い
if __name__=='__main__':
    a=sys.argv;n=[float(x) for x in a[4:]];s,d=移す(K.読む(a[1]),K.読む(a[2]),*n);K.書く(s,a[3]);print('長さ',round(s.duration,2),'合わせの違い',round(float(d),2),'（同じ文なら小さい。大きい時は 文が違うか 雑音）')
