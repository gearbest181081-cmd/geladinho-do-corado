import json,re
s=open('src.html').read()
qr=open('qrlib.js').read()
lg=open('logic.js').read()
import unicodedata
def strip(n): return re.sub(r'[^A-Za-z0-9 .\-]','',''.join(c for c in unicodedata.normalize('NFD',n) if unicodedata.category(c)!='Mn')).upper()
f={strip(k):v for k,v in json.load(open('fotos/fotos.json')).items()}
s=s.replace('/*QRLIB*/',qr).replace('/*LOGIC*/',lg).replace('/*PHOTOS*/','const FOTOS='+json.dumps(f)+';')
import base64,glob,os
for f in glob.glob('img/fx/*.webp'):
    n=os.path.basename(f)[:-5]; s=s.replace('@@FX:'+n+'@@','data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode())
assert '@@FX' not in s
g={n[:-4]:base64.b64encode(open('ice3d/models/'+n,'rb').read()).decode() for n in os.listdir('ice3d/models') if n.endswith('.glb')}
s=s.replace('/*GLB*/','window.GEL_GLB='+json.dumps(g)+';')
s=s.replace('/*ICE3D*/',open('ice3d/ice3d.min.js').read().replace('</script','<\\/script'))
api=open('api-url.txt').read().strip() if os.path.exists('api-url.txt') else ''
s=s.replace('/*APIURL*/',api)
os.makedirs('docs',exist_ok=True); open('docs/index.html','w').write(s); open('docs/.nojekyll','w').write('')
import shutil; shutil.copy('logic.js','google-planilha/Logica.gs'); shutil.copy('Code.gs','google-planilha/Code.gs')
print('docs/index.html', len(s)//1024, 'KB')
