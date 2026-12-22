"""cards/ + src/ -> docs/ (served by GitHub Pages)"""
import json,glob,hashlib,os,shutil,subprocess,sys
R=os.path.dirname(os.path.abspath(__file__));os.chdir(R);sys.path.insert(0,'tools')
import check,check_patterns
bad=[];words=[];usage=[]
WL=json.load(open('cards/words.json'));PL=json.load(open('cards/patternwords.json'));wi={w['id']:w for w in WL};pi={p['id']:p for p in PL}
for s in dict.fromkeys(w['slug'] for w in WL):
    c,e=check.check(s);bad+=e;words+=[{**x,**{k:wi[x['id']][k] for k in('topic','group') if k in wi[x['id']]}} for x in c]
for s in dict.fromkeys(p['slug'] for p in PL):
    c,e=check_patterns.check(s);bad+=e;usage+=[{**x,'p':pi[x['id']]['p'],'group':pi[x['id']]['group']} for x in c]
if bad:sys.exit('\n'.join(bad))
data=json.dumps({'words':words,'usage':usage},ensure_ascii=False,separators=(',',':'))
rd=lambda f:open('src/'+f,encoding='utf-8').read()
for f in glob.glob('docs/data-*.json'):os.remove(f)
name='data-'+hashlib.sha256(data.encode()).hexdigest()[:10]+'.json';open('docs/'+name,'w',encoding='utf-8').write(data)
html=rd('page.html').replace('/*CSS*/',rd('style.css')).replace('/*CORE*/',rd('core.js')).replace('/*DATA*/',name).replace('/*APP*/',rd('phrases.js')+rd('app.js'))
open('docs/index.html','w',encoding='utf-8').write(html)
v=hashlib.sha256((html+data+rd('sw.js')).encode()).hexdigest()[:12]
open('docs/sw.js','w').write(rd('sw.js').replace('__V__',v).replace('__DATA__',name))
shutil.copy('src/manifest.webmanifest','docs/');[shutil.copy(f,'docs/') for f in glob.glob('src/icons/*.png')];open('docs/.nojekyll','w').close()
print(len(words),'words,',len(usage),'usage patterns,',len(data)//1024,'KB data, version',v)
