"""Check pattern files. Usage: python3 tools/check_patterns.py [group-slug ...]"""
import json,re,sys,glob,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W=json.load(open(R+'/cards/patternwords.json'))
def check(slug):
    err=[];cs=[]
    for f in sorted(glob.glob(f'{R}/cards/usage-{slug}*.json')):
        try:cs+=json.load(open(f))
        except Exception as e:err.append(f'{os.path.basename(f)}: invalid JSON: {e}')
    want={w['id']:w for w in W if w['slug']==slug};seen=set()
    for c in cs:
        i=c.get('id','?');E=lambda m:err.append(f'{i}: {m}')
        if i not in want:E('id not in list');continue
        if i in seen:E('duplicate')
        seen.add(i)
        if set(c)-{'id','de','q','no'}:E('unknown fields')
        if not c.get('de') or len(c['de'])>60:E('de missing or too long')
        if len(c.get('no',''))>110:E('note too long')
        if len(c.get('q',[]))!=3:E('needs exactly 3 questions')
        for q in c.get('q',[]):
            s,o=q.get('s',''),q.get('o',[])
            m=re.findall(r'\*([^*]+)\*',s)
            if len(m)!=1:E('needs one *answer*: '+s);continue
            if len(s)>92:E('sentence too long: '+s)
            if len(o) not in(2,3) :E('needs 2-3 wrong options: '+s)
            if m[0].lower() in [x.lower() for x in o] or len(set(o))!=len(o):E('option repeats answer: '+s)
            if slug!='forms' and m[0].lower()!=want[i]['a'].lower():E(f'answer {m[0]} is not {want[i]["a"]}')
            if not re.search(r'[.!?]["”’]?$',s):E('end punctuation: '+s)
        if '—' in json.dumps(c,ensure_ascii=False):E('no em dashes')
    err+=[i+': missing' for i in want if i not in seen]
    return cs,err
if __name__=='__main__':
    n=b=0
    for s in(sys.argv[1:] or sorted({w['slug'] for w in W})):
        c,e=check(s);n+=len(c);b+=len(e);print(s,len(c),'patterns',len(e),'problems');[print('  ',x) for x in e[:40]]
    print('total',n,b);sys.exit(bool(b))
