from pathlib import Path
import subprocess,sys,json
from PIL import Image
root=Path(__file__).resolve().parents[1]
subprocess.run([sys.executable,'tools/test_native_40.py'],cwd=root,check=True)
for name,size in [('icon-only.png',1024),('icon-background.png',1024),('icon-foreground.png',1024),('splash.png',2732),('splash-dark.png',2732)]:
 with Image.open(root/'native-assets'/name) as im:
  assert im.size==(size,size);im.verify()
subprocess.run(['node','tools/test_lifecycle_41.js'],cwd=root,check=True)
print('PASS: five native artwork files and lifecycle tests')
