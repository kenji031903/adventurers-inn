import subprocess as S,time,re,json,os
P='jp.kenji.komado2'; L=open('out/結果.txt','w')
def sh(c,t=90):
    try: return S.run(c,shell=True,capture_output=True,text=True,timeout=t).stdout
    except Exception as e: return 'TIMEOUT '+str(e)
def log(*a): print(*a,flush=True); print(*a,file=L,flush=True)
S.Popen('node --no-warnings .github/inn-server.mjs 8788',shell=True); time.sleep(1); sh('adb reverse tcp:8788 tcp:8788')
sh('adb shell settings put secure immersive_mode_confirmations confirmed')
sh('adb shell mkdir -p /sdcard/Pictures/t')
for f in sorted(os.listdir('photos')): sh(f'adb push photos/{f} /sdcard/Pictures/t/{f}'); sh(f'adb shell am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Pictures/t/{f}')
time.sleep(5); log('photos',sh("adb shell content query --uri content://media/external/images/media --projection _id").count('Row:'))
N=[0]
def shot(n): N[0]+=1; sh(f'adb exec-out screencap -p > out/{N[0]:02d}_{n}.png')
def ui():
    sh('adb shell uiautomator dump /sdcard/u.xml',40); return sh('adb shell cat /sdcard/u.xml')
def nodes(x):
    r=[]
    for m in re.finditer(r'<node [^>]*>',x):
        g=dict(re.findall(r'([\w-]+)="([^"]*)"',m.group(0))); b=list(map(int,re.findall(r'\d+',g.get('bounds','')))) or [0]*4
        g['c']=((b[0]+b[2])//2,(b[1]+b[3])//2); g['b']=b; r.append(g)
    return r
def tap(c): sh(f'adb shell input tap {c[0]} {c[1]}')
def cdp(e):
    pid=sh(f'adb shell pidof {P}').strip(); sh(f'adb forward tcp:9222 localabstract:webview_devtools_remote_{pid}'); return sh(f"node .github/cdpx.js 9222 '{e}'",40).strip()
def pick(want):
    time.sleep(4); log('  picker:',sh('adb shell dumpsys activity activities | grep -m1 topResumedActivity').strip()); done=set(); 
    for r in range(26):
        x=nodes(ui())
        if r==0: open('out/ui.txt','w').write('\n'.join(str({k:g.get(k) for k in('resource-id','content-desc','text','class','bounds','checkable','selected','clickable')}) for g in x)); shot('選ぶ画面')
        th=[g for g in x if re.search(r'(Photo|写真|IMG_|taken)',g.get('content-desc','')) and g['b'][2]-g['b'][0]>150 and g['b'][3]-g['b'][1]>150]
        for g in th:
            k=g['content-desc']
            if k in done or len(done)>=want or g['b'][3]>2150: continue
            tap(g['c']); done.add(k); time.sleep(.35)
        if len(done)>=want: break
        sh('adb shell input swipe 540 1700 540 900 700'); time.sleep(1.2)
    shot('選んだ'); x=nodes(ui()); b=[g for g in x if re.match(r'(Add|Done|Select|追加|OPEN|Open)',g.get('text','') or '')]; log('  tapped',len(done),'button',[g['text'] for g in b])
    if b: tap(b[-1]['c'])
for apk in 'ACB':
    sh(f'adb uninstall {P}'); log('==',{'A':'今の小窓(v2.9)','C':'次の小窓(main)','B':'次の小窓+50枚までの選ぶ画面'}[apk],sh(f'adb install -r -g {apk}.apk',200).strip()[-10:])
    sh(f'adb shell appops set {P} SYSTEM_ALERT_WINDOW allow'); sh(f'adb shell am start -W -n {P}/.MainActivity'); time.sleep(12); shot('開いた'); log('  url',cdp('location.href'))
    for mode,want in {'A':[('watch',1),('old',1),('watch',50),('old',50),('new',50)],'C':[('watch',50),('new',50)],'B':[('watch',50),('new',50),('watch',53)]}[apk]:
        if 'pick.html' not in cdp('location.href') or sh('adb shell dumpsys activity activities | grep -m1 topResumedActivity').count(P)==0: sh(f'adb shell am start -W -n {P}/.MainActivity'); time.sleep(4)
        cdp(f'window.R=null;window.MODE="{mode}";1'); cdp('i.value="";i.click();1'); pick(want); t=time.time(); r='null'
        while time.time()-t<100:
            r=cdp('window.R')
            if r not in('null','','undefined'): break
            time.sleep(1.5)
        try:
            j=json.loads(r); j=json.loads(j) if isinstance(j,str) else j
            if 'watch' in j: q=j.pop('watch'); j['読めた']=[x for x in q if isinstance(x[1],int)][-1:] ; j['読めなくなった']=[x for x in q if isinstance(x[1],str) or isinstance(x[2],str)][:2]
            if 'r' in j: q=j.pop('r'); j['入った']=sum(isinstance(x[0],int) for x in q); j['だめ']=[x for x in q if isinstance(x[0],str)][:2]; j['終わり']=q[-1][1]
            r=json.dumps(j,ensure_ascii=False)
        except Exception as e: pass
        log(' ',apk,mode,want,r); shot(f'{apk}_{mode}_{want}')
        for k in range(3):
            if 'photopicker' in sh('adb shell dumpsys activity activities | grep -m1 topResumedActivity'): sh('adb shell input keyevent KEYCODE_BACK'); time.sleep(2)
L.close()
