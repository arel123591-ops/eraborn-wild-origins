"""Run from this project with an extracted 43 Preview as the sole argument.
Compare warmed-up software-rendered portraits including synchronous readback."""
import sys, subprocess, os, tempfile
from pathlib import Path
here=Path(__file__).resolve().parents[1]
old=Path(sys.argv[1]).resolve()
with tempfile.TemporaryDirectory() as folder:
 for version,root in [(43,old),(44,here)]:
  src=(here/'tools/portraits200.py').read_text()
  src=src.replace('  err=proc(','''  import time, statistics
  samples=[]
  for repeat in range(9):
   start=time.perf_counter()
   sample()
   samples.append(1000*(time.perf_counter()-start))
  print("MEASURE",key,"median ms",round(statistics.median(samples),2),flush=True)
  err=proc(''')
  src=src.replace(' def save(self):',' def save(self):\n  return')
  (Path(folder)/'portraitbench.py').write_text(src)
  driver=(root/'tools/test_shader_64.py').read_text().replace('from portraits200 import','from portraitbench import')
  print('VERSION',version,flush=True)
  subprocess.run([sys.executable,'-c',driver,'--portraits'],cwd=root,env={**os.environ,'PYTHONPATH':os.pathsep.join([folder,str(root/'tools')])},check=True)
