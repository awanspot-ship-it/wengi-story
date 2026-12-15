import re,collections
nas=open('naskah.md',encoding='utf-8').read()
order=[];who={};sc={};cur=None
for l in nas.split('\n'):
    m=re.match(r'## ADEGAN (\d+)',l)
    if m: cur=int(m[1])
    m=re.match(r'\| (\d+[a-z]?) \| (\w+) \|',l)
    if m and m[2]!='Tokoh': order.append(m[1]); who[m[1]]=m[2]; sc[m[1]]=cur
def expand(b):
    ids=re.findall(r'\d+[a-z]?',b)
    if len(ids)==1: return ids
    a,z=ids[0],ids[-1]; return order[order.index(a):order.index(z)+1]
cov=collections.Counter(); shots={}
for l in open('shot.md',encoding='utf-8'):
    m=re.match(r'\| (\d+\.\d+) \| ([^|]*)\|',l)
    if not m: continue
    c=[x.strip() for x in l.split('|')[1:-1]]
    if len(c)!=9: print('kolom',m[1],len(c))
    shots[m[1]]=c; b=c[1]
    if b.startswith('('): continue
    for n in expand(b): cov[n]+=1
ab={'TARNO':'T','RAKA':'R','NADIA':'N','SARI':'S','DIMAS':'D','BIMO':'B','NARATOR':'Nar'}
bad=0
for k,c in shots.items():
    if c[1].startswith('('): continue
    for n in expand(c[1]):
        if sc[n]!=int(k.split('.')[0]): print('salah adegan',k,n); bad+=1
        if not re.search(r'\b%s\b'%ab[who[n]],c[8]): print('mulut',k,n,who[n],c[8]); bad+=1
print('shot',len(shots),'baris',len(order),'hilang',[n for n in order if n not in cov],'dobel',[n for n,v in cov.items() if v>1],'masalah',bad)
