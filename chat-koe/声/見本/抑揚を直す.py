# 声の高さの線だけを書き直す（声の質・長さ・間は素のまま）。 python3 抑揚を直す.py [出す先の音フォルダ]
#   線の手本: 郡史郎の論文（質問の上がり方・「ね」の型）と、人の朗読から学んだ読み上げ HTS Voice "Mei"（(c) 名古屋工業大学, CC BY 3.0）の高さの形。だれかの声の質は使っていない
#   使い方: 高さの線.json の 案ごとの [秒, 半音] の点を、素/<文>.mp3 にのせる。半音の 0 は「基準Hz」。
#   細かい揺れ（150ミリ秒より速い動き）は素の声のものを残す。だから線が のっぺりしない
import sys,os,json,subprocess,tempfile,numpy as np,parselmouth
from parselmouth.praat import call
H=os.path.dirname(os.path.abspath(__file__));T=tempfile.mkdtemp()
def 読む(p):
    w=T+'/a.wav';subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1',w],check=True);return parselmouth.Sound(w)
def 高さ(s):
    p=s.to_pitch_ac(time_step=.005,pitch_floor=120,pitch_ceiling=750);return p.xs(),p.selected_array['frequency']
def 山なり(ts,点):  # 点のあいだを なめらかに（行きすぎない曲線）つなぐ
    x=np.array([a for a,_ in 点]);y=np.array([b for _,b in 点],float);h=np.diff(x);d=np.diff(y)/h;m=np.zeros(len(x))
    for i in range(1,len(x)-1):
        if d[i-1]*d[i]>0: a,b=2*h[i]+h[i-1],h[i]+2*h[i-1];m[i]=(a+b)/(a/d[i-1]+b/d[i])
    m[0],m[-1]=d[0],d[-1];t=np.clip(ts,x[0],x[-1]);i=np.clip(np.searchsorted(x,t,'right')-1,0,len(h)-1);u=(t-x[i])/h[i]
    return (2*u**3-3*u**2+1)*y[i]+(u**3-2*u**2+u)*h[i]*m[i]+(3*u**2-2*u**3)*y[i+1]+(u**3-u**2)*h[i]*m[i+1]
def 細かい揺れ(ts,f):
    o=np.zeros(len(f));v=np.flatnonzero(f>0)
    if not len(v): return o
    for g in np.split(v,np.flatnonzero(np.diff(v)>1)+1):
        y=12*np.log2(f[g]);n=len(g)
        for k in range(n):
            a,b=max(0,k-15),min(n,k+16);r=min(k-a,b-1-k);w=y[k-r:k+r+1];o[g[k]]=y[k]-w.mean()
    return np.clip(o,-.8,.8)
def 直す(s,点,基準,揺れ=1.0):
    ts,f=高さ(s);v=f>0;新=基準*2**((山なり(ts,点)+揺れ*細かい揺れ(ts,f))/12)
    M=call(s,'To Manipulation',.005,100,750);P=call('Create PitchTier','p',0,s.duration)
    for t,h in zip(ts[v],新[v]): call(P,'Add point',float(t),float(h))
    call([P,M],'Replace pitch tier');return call(M,'Get resynthesis (overlap-add)')
def 書く(s,o):
    w=T+'/b.wav';s.save(w,'WAV');subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','alimiter=limit=0.9','-ac','1','-b:a','96k',o],check=True)
if __name__=='__main__':
    出=sys.argv[1] if len(sys.argv)>1 else H+'/音';J=json.load(open(H+'/高さの線.json'))
    for 案,A in J['案'].items():
        for 文,点 in A['線'].items():
            s=読む(f'{H}/素/{文}.mp3');書く(直す(s,点,A['基準Hz']),f'{出}/{案}_{文[2:]}.mp3')
