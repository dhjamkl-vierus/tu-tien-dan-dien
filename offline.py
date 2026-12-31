"""Tạo bản HTML offline bằng Python 3, không cần thư viện ngoài."""
from pathlib import Path
import base64,re
root=Path(__file__).resolve().parent
import zipfile, shutil
game=root/'game'
game.mkdir(exist_ok=True)
shutil.copyfile(root/'index.html',game/'index.html')
for i in range(1,6):
 with zipfile.ZipFile(root/f'images-{i}.zip') as z:
  for name in z.namelist():
   if not re.fullmatch(r'[0-9a-f]{18}\.(png|webp)',name):raise ValueError(name)
   (game/name).write_bytes(z.read(name))
src=(game/'index.html').read_text(encoding='utf8')
files={p.name for p in game.iterdir() if p.suffix in {'.png','.webp'}}
used=set()
def embed(m):
 name=m.group()
 used.add(name)
 p=game/name
 return 'data:image/'+p.suffix[1:]+';base64,'+base64.b64encode(p.read_bytes()).decode()
html=re.sub(r'[0-9a-f]{18}\.(?:webp|png)',embed,src)
assert files==used,files^used
version=re.search(r'<title>.*?(V[0-9.]+)',html)[1]
out=root/('Tu-Tien-'+version+'.html')
out.write_text(html,encoding='utf8')
print(out.name,len(used),'ảnh')
