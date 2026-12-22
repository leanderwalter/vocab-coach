"""cards/wordlist.txt -> cards/words.json (stable ids)"""
import re,json,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S={'Business':'business','Money & economy':'money','Science':'science','Technology':'tech','Everyday life':'everyday','Entertainment & culture':'culture','Society & politics':'society','People & feelings':'people','Speaking & arguing':'speaking','Idioms & phrasal verbs':'idioms','Native phrases':'phrases'}
out=[];used={};t=g=None
for l in open(R+'/cards/wordlist.txt'):
    l=l.strip()
    if l.startswith('# '):t=l[2:];g=None;continue
    if l.startswith('## '):g=l[3:];continue
    for x in re.split(r';\s*' if g else r',\s*(?![^(]*\))',l) if l else []:
        w=re.sub(r'\s*\(.*?\)','',x).strip();h=(re.search(r'\((.*?)\)',x) or [0,''])[1]
        i=re.sub(r'[^a-z0-9]+','-',w.lower().replace("'",'')).strip('-')
        if i in used:i+='-'+S[t]
        assert i not in used,i
        used[i]=1;out.append(dict(id=i,w=w,hint=h,topic=t,slug=S[t],**({'group':g} if g else {})))
json.dump(out,open(R+'/cards/words.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
print(len(out),Counter(o['slug'] for o in out))
