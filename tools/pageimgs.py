import json, sys, urllib.request, urllib.parse, time, re
UA={'User-Agent':'DualityFanSite/0.1 (personal project)'}
def api(host, p):
    u=f'https://{host}/api.php?'+urllib.parse.urlencode({**p,'format':'json'})
    return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=25))
for line in sys.stdin:
    line=line.strip()
    if not line: continue
    tag,host,title,pat=line.split('|',3)
    try:
        d=api(host,{'action':'query','titles':title,'redirects':1,'generator':'images','gimlimit':500,'prop':'imageinfo','iiprop':'url|size'})
        pages=d.get('query',{}).get('pages',{}).values()
        hits=[p for p in pages if re.search(pat,p['title'],re.I) and 'imageinfo' in p]
        print(f'== {tag} ({len(list(pages))} imgs)')
        for p in hits[:12]:
            i=p['imageinfo'][0]; print('  ',p['title'][5:],i['width'],'x',i['height'],'|',i['url'].split('/revision')[0])
    except Exception as e: print('==',tag,'ERR',e)
    time.sleep(0.7)
