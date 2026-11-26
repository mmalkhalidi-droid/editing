import json,subprocess
T=1.08  # tempo
A=json.load(open("vo/align.json"))
gaps={0:0.6,3:0.5,4:0.35,5:0.35,6:0.3}  # extra pause before line i
t=0.5; lines=[]
for i,l in enumerate(A):
    t+=gaps.get(i,0.0) if i else 0
    al=l["align"]; ch=al["characters"]; st=al["character_start_times_seconds"]; en=al["character_end_times_seconds"]
    # words
    words=[];cur="";ws=None
    for c,s in zip(ch,st):
        if c==" ":
            if cur: words.append({"w":cur,"t":round(t+ws/T,3)}); cur=""
        else:
            if not cur: ws=s
            cur+=c
    if cur: words.append({"w":cur,"t":round(t+ws/T,3)})
    speech_end=max(en)/T
    lines.append({"i":i,"start":round(t,3),"end":round(t+speech_end,3),"words":words})
    t=t+speech_end+0.25
total=round(t+3.2,2)
json.dump({"lines":lines,"total":total},open("timing.json","w"),ensure_ascii=False,indent=1)
# audio mix
inp=[];flt=[]
for i,l in enumerate(lines):
    inp+=["-i",f"vo/{i:02d}.mp3"]
    flt.append(f"[{i}:a]atempo={T},adelay={int(l['start']*1000)}:all=1[a{i}]")
flt.append("".join(f"[a{i}]" for i in range(len(lines)))+f"amix=inputs={len(lines)}:normalize=0,apad,atrim=0:{total},loudnorm=I=-15:TP=-1.5[out]")
subprocess.run(["ffmpeg","-v","error","-y",*inp,"-filter_complex",";".join(flt),"-map","[out]","-ar","48000","-c:a","aac","-b:a","192k","vo_mix.m4a"],check=True)
for l in lines: print(l["start"],l["end"]," ".join(w["w"] for w in l["words"]))
print("total",total)
