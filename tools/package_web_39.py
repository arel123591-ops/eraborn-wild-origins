"""Create clean web payload for a separately configured native wrapper."""
from pathlib import Path
import shutil, subprocess, sys
root=Path(__file__).resolve().parents[1]
subprocess.run([sys.executable,str(root/'tools/build_web.py'),'--check'],check=True)
out=root/'dist';out.mkdir(exist_ok=True)
for name in ('index.html','privacy.html'): shutil.copy2(root/name,out/name)
shutil.copytree(root/'assets',out/'assets',dirs_exist_ok=True)
print('Web payload staged in dist; native signing and store submission not included.')
