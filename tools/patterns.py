"""cards/patternlist.txt -> cards/patternwords.json"""
import re,json,os
from collections import Counter
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S={'Verb + preposition':'verbs','Adjective + preposition':'adjectives','Noun + preposition':'nouns','Verb + -ing or to':'forms','No preposition':'none','Time, place & fixed phrases':'phrases','Linking words':'linking'}
out=[];ids=set();g=None
for l in open(R+'/cards/patternlist.txt'):
    l=l.strip()
    if l.startswith('# '):g=l[2:];continue
    for x in [y.strip() for y in l.split(';') if y.strip()]:
        a=re.search(r'\[(.*?)\]',x)[1]
        i='u-'+re.sub(r'[^a-z0-9]+','-',x.lower().replace("'",'').replace('–','no-prep')).strip('-')
        assert i not in ids,i
        ids.add(i);out.append(dict(id=i,p=x,a=a,group=g,slug=S[g]))
json.dump(out,open(R+'/cards/patternwords.json','w'),ensure_ascii=False,indent=0);print(len(out),Counter(o['slug'] for o in out))
