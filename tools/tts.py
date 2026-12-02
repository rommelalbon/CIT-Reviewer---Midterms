# Records queue.json with Kokoro (American female voice af_heart) into audio/<id>.mp3
import json,os,sys,subprocess,time,tempfile
import soundfile as sf
from kokoro_onnx import Kokoro
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M='/tmp/claude-0/-home-claude/0aedb69e-4227-5a80-bd8c-918cabc4ad67/scratchpad/tts'
k=Kokoro(M+'/kokoro-v1.0.int8.onnx',M+'/voices-v1.0.bin')
Q=json.load(open(os.path.join(R,'tools','queue.json')))
done=0;t0=time.time()
for it in Q:
    out=os.path.join(R,'audio',it['h']+'.mp3')
    if os.path.exists(out): continue
    try:
        s,sr=k.create(it['text'],voice='af_heart',speed=1.0,lang='en-us')
        tmp=out+'.wav';sf.write(tmp,s,sr)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-ac','1','-b:a','32k',out+'.part.mp3'],check=True)
        os.replace(out+'.part.mp3',out);os.remove(tmp)
        done+=1
        if done%25==0: print(done,'/',len(Q),round(time.time()-t0),'s',flush=True)
    except Exception as e:
        print('ERR',it['h'],e,flush=True)
print('FINISHED',done,round(time.time()-t0),'s',flush=True)
