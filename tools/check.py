"""Check card files. Usage: python3 tools/check.py [topic-slug]  (no argument = everything)"""
import json,re,sys,glob,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W=json.load(open(R+'/cards/words.json'))
LIM=dict(de=60,de_min=2,df=85,use=120,ex=90,wo=120)
IPA=set("abdefhijklmnoprstuvwzæðŋɑɒɔəɛɜɡɪʃʊʌʒθː ˈˌ.()-,")
def check(slug):
    err=[];cards=[]
    for f in sorted(glob.glob(f'{R}/cards/{slug}-*.json')):
        try:cards+=json.load(open(f))
        except Exception as e:err.append(f'{os.path.basename(f)}: invalid JSON: {e}')
    want={w['id']:w for w in W if w['slug']==slug};seen=set()
    for c in cards:
        i=c.get('id','?');E=lambda m:err.append(f'{i}: {m}')
        if i not in want:E('id not in word list');continue
        if i in seen:E('duplicate')
        seen.add(i)
        ph=slug=='phrases'
        for k in('w','pos','de','df','use','col','ex')+(()if ph else('us',)):
            if not c.get(k):E('missing '+k)
        if set(c)-{'id','w','pos','us','uk','de','df','use','col','ex','wo'}:E('unknown field '+str(set(c)))
        for k in('de','df','use','wo'):
            if c.get(k) and len(c[k])>LIM[k]:E(f'{k} too long ({len(c[k])}>{LIM[k]})')
        if len(c.get('ex',[]))!=2:E('needs exactly 2 examples')
        for e in c.get('ex',[]):
            if len(re.findall(r'\*[^*]+\*',e))!=1 or e.count('*')!=2:E('example needs exactly one *marked* target: '+e)
            if len(e)>LIM['ex']+2:E(f'example too long ({len(e)}): '+e)
            if not re.search(r'[.!?]["”’]?$',e):E('example without end punctuation: '+e)
        if not(1 if ph else 2)<=len(c.get('col',[]))<=3:E('needs 2-3 col')
        if c.get('w')!=want[i]['w']:E('w differs from word list')
        for k in('us','uk'):
            bad=set(c.get(k,''))-IPA
            if bad:E(f'{k} has unexpected symbols {bad}')
        if c.get('uk') and c.get('uk')==c.get('us'):E('uk same as us: leave uk out')
        if any('—' in str(v) for v in c.values()):E('no em dashes')
    for i in want:
        if i not in seen:err.append(i+': card missing')
    return cards,err
if __name__=='__main__':
    n=0;bad=0
    for s in(sys.argv[1:] or sorted({w['slug'] for w in W})):
        c,e=check(s);n+=len(c);bad+=len(e);print(s,len(c),'cards',len(e),'problems');[print('  ',x) for x in e[:40]]
    print('total',n,'cards',bad,'problems');sys.exit(bool(bad))
