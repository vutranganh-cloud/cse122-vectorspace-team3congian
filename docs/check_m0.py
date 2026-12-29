from pathlib import Path
import re,csv,hashlib,struct
root=Path(__file__).resolve().parents[1]
docs=root/'docs'
def read(n):return (docs/(n+'.md')).read_text(encoding='utf8')
def data(n):
 with (docs/(n+'.csv')).open(encoding='utf-8-sig') as f:return list(csv.DictReader(f))
tasks=data('trello-tasks')
keys={t['id'] for t in tasks}
assert len(tasks)==len(keys)==114
assert all(all(t.values()) and t['owner']!=t['reviewer'] for t in tasks)
for prefix,n in zip(['L','SIM','F','G','S','T','A','C','PRJ'],[40,24,7,3,5,4,3,8,8]):
 assert {prefix+str(i).zfill(2) for i in range(1,n+1)}<=keys
routes=re.findall(r'^\| [GSTAC]\d\d \|.*?([\w-]+\.html)',read('screen-list'),re.M)
assert len(set(routes))==23 and all((root/p).is_file() for p in routes)
m=read('dstt-source-map')
assert list(map(int,re.findall(r'^\|(\d+)\|D',m,re.M)))==list(range(1,185))
ds=re.findall(r'^\| (D\d\d)\..*?\| (\d+)–(\d+) \|.*\| (\d+) \|$',m,re.M)
assert len(ds)==14 and sum(int(q[-1]) for q in ds)==45
idx=data('concept-index')
assert len(idx)==len({q['conceptId'] for q in idx})
for q in idx:
 assert all(q.values()) and q['lessonId'] in keys and set(q['labId'].split(', '))<=keys,q
 if q['coverageKind']=='core':
  _,b,e,_=next(r for r in ds if r[0]==q['lecture'])
  assert all(int(b)<=int(p)<=int(e) for p in q['sourcePages'].split('–'))
assert len(re.findall(r'^\| Trang ',read('pdf-figure-map'),re.M))==10
src=next((docs/'sources').glob('*.html'))
assert hashlib.sha256(src.read_bytes()).hexdigest() in read('prototype-audit')
for w in [390,1440]:
 assert struct.unpack('>II',(root/f'design/mockups/{w}.png').read_bytes()[16:24])==(w,1050)
print('PASS M0',len(idx),'concepts',len(tasks),'tasks',len(routes),'routes',len(ds),'lectures, 184 pages, 45 periods, 10 figures, SHA256, PNG')
