import json, sys, urllib.request, urllib.parse, time
UA={'User-Agent':'DualityFanSite/0.1 (personal project)'}
def q(host, search):
    p={'action':'query','generator':'search','gsrsearch':search,'gsrlimit':3,'prop':'pageimages','piprop':'original','format':'json'}
    u=f'https://{host}/api.php?'+urllib.parse.urlencode(p)
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=20)
        d=json.load(r)
    except Exception as e:
        return f'ERR {e}'
    pages=sorted(d.get('query',{}).get('pages',{}).values(),key=lambda x:x.get('index',9))
    return ' || '.join(f"{p['title']} -> {p.get('original',{}).get('source','-')} {p.get('original',{}).get('width','')}x{p.get('original',{}).get('height','')}" for p in pages)
for line in sys.stdin:
    line=line.strip()
    if not line: continue
    cid,host,s=line.split('|')
    print(cid,'::',q(host,s)); time.sleep(0.8)
