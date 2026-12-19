import sys,base64,json,io
from PIL import Image,ImageOps
from pathlib import Path
files=json.load(sys.stdin)
for i,f in enumerate(files):
 with Image.open(f) as im:
  im=ImageOps.exif_transpose(im).convert('RGB')
  im.thumbnail((420,300) if i%5==0 else (310,230))
  b=io.BytesIO()
  im.save(b,'WEBP',quality=78,method=3)
  print('data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode())
