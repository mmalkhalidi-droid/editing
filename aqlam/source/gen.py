import json,base64,urllib.request,os
V="LEqoCOGNjyExRiRUZhkv"
lines=["تبون عيالكم يتفوقون في دراستهم؟",
"بس الوقت ما يكفي تراجعون وياهم كل المواد",
"والدروس الخصوصية… تكلفتها عالية",
"والأفضل؟",
"إن ولدكم يتعلم من أي مكان، وفي أي وقت",
"مع أقلام",
"منصة تعليمية أونلاين، من الصف الأول لين الصف الثاني عشر",
"دروس مبسطة، واختبارات تفاعلية، وتقارير توصلكم عن مستواه أول بأول",
"ولحد الحين، انضم لنا أكثر من خمسين ألف طالب",
"سجّلوا عيالكم اليوم، وخلّوا أقلام وياهم في كل خطوة"]
out=[]
for i,t in enumerate(lines):
    body=json.dumps({"text":t,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.5,"similarity_boost":0.8,"style":0.3}}).encode()
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",data=body,headers={"Content-Type":"application/json","xi-api-key":"dummy"})
    d=json.load(urllib.request.urlopen(r))
    open(f"vo/{i:02d}.mp3","wb").write(base64.b64decode(d["audio_base64"]))
    out.append({"text":t,"align":d["alignment"]})
    print(i,"ok")
json.dump(out,open("vo/align.json","w"),ensure_ascii=False)
