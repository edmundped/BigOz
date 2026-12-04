"""Splice the explorer toolkit, explorers and CSS into index.html. Idempotent.
Each explorer file starts with a header comment:  /* @topic pt_comp @order 1 */
Usage:
  python3 integrate.py                       -> writes the real app (../index.html)
  python3 integrate.py --out DIR [--only a,b] -> writes a private test copy DIR/index.html (+assets link)
"""
import re, glob, subprocess, os, sys
HERE=os.path.dirname(os.path.abspath(__file__))+"/"; SRC=HERE+"../index.html"; D=HERE+"econx/"
args=sys.argv[1:]; out=None; only=None
if "--out" in args: out=args[args.index("--out")+1]
if "--only" in args: only=set(args[args.index("--only")+1].split(","))
s=open(SRC,encoding="utf-8").read()
def splice(s,a,b,content):
    i=s.index(a)+len(a); j=s.index(b,i); return s[:i]+"\n"+content+"\n"+s[j:]
files=sorted(f for f in glob.glob(D+"*.js") if not os.path.basename(f).startswith("_"))
if only: files=[f for f in files if os.path.basename(f)[:-3] in only or os.path.basename(f)[:-3]=="monop"]
maps={}
for f in files:
    h=re.search(r"@topic\s+(\w+)(?:\s+@order\s+(\d+))?",open(f).read()[:400])
    if not h: sys.exit("missing @topic header in "+f)
    maps.setdefault(h.group(1),[]).append((int(h.group(2) or 1),os.path.basename(f)[:-3]))
mp="/* which explorers each topic shows, in order (generated from @topic headers) */\nObject.assign(PREP_EXPLORE,{"+",".join(f'{t}:{[k for _,k in sorted(v)]!r}'.replace("'",'"') for t,v in maps.items())+"});"
new="\n".join(open(f).read() for f in files)+"\n"+mp
css="\n".join(open(f).read() for f in [D+"_toolkit.css"]+sorted(g for g in glob.glob(D+"*.css") if not os.path.basename(g).startswith("_")) if (not only or f.endswith("_toolkit.css") or os.path.basename(f)[:-4] in only))
s=splice(s,"/* <<ECONX-V2 */","/* ECONX-V2>> */",open(D+"_toolkit.js").read())
s=splice(s,"/* <<ECONX-NEW */","/* ECONX-NEW>> */",new)
if "/* <<ECONX-CSS */" not in s: s=s.replace("</style>","/* <<ECONX-CSS */\n/* ECONX-CSS>> */\n</style>",1)
s=splice(s,"/* <<ECONX-CSS */","/* ECONX-CSS>> */",css)
# ---- COURSE course engine, modules and course explorers ----
C=HERE+"course/"
if "/* <<CRS-ENGINE */" in s:
    s=splice(s,"/* <<CRS-ENGINE */","/* CRS-ENGINE>> */",open(C+"_engine.js").read()+("\n"+open(C+"_cartel.js").read() if os.path.exists(C+"_cartel.js") else ""))
    mods=sorted(f for f in glob.glob(C+"w*.js"))
    s=splice(s,"/* <<CRS-DATA */","/* CRS-DATA>> */","const CRS_MODULES=[];\n"+"\n".join(open(f).read() for f in mods))
    cx=sorted(glob.glob(C+"x_*.js"))
    s=splice(s,"/* <<ECONX-NEW */","/* ECONX-NEW>> */",new+"\n/* COURSE course explorers */\n"+"\n".join(open(f).read() for f in cx))
    ccss=open(C+"_engine.css").read()+("\n"+open(C+"_cartel.css").read() if os.path.exists(C+"_cartel.css") else "")+"\n"+"\n".join(open(f).read() for f in sorted(glob.glob(C+"x_*.css")))
    s=splice(s,"/* <<CRS-CSS */","/* CRS-CSS>> */",ccss)
    print("crs modules:",[os.path.basename(f) for f in mods],"| course explorers:",[os.path.basename(f) for f in cx])
dst=SRC
if out:
    os.makedirs(out,exist_ok=True); dst=os.path.join(out,"index.html")
    if not os.path.exists(os.path.join(out,"assets")): os.symlink(os.path.abspath(HERE+"../assets"),os.path.join(out,"assets"))
open(dst,"w",encoding="utf-8").write(s)
import tempfile; tmp=os.path.join(tempfile.gettempdir(),"all-%d.js"%os.getpid())
open(tmp,"w").write("\n;\n".join(re.findall(r"<script>(.*?)</script>",s,re.S)))
r=subprocess.run(["node","--check",tmp],capture_output=True,text=True)
print("wrote",dst,"| map:",{t:[k for _,k in sorted(v)] for t,v in maps.items()},"| js:","ok" if r.returncode==0 else r.stderr[:800])
