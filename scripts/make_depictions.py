"""Generate 2-D textbook-style coordinates for every graph in the question bank.

No runtime chemistry dependency. Rings are regular polygons; acyclic scaffolds are
zigzag chains. Side branches are selected with a deterministic geometric search.
The authored graph (and therefore the grading key) is never altered.
"""
import json, math, subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
JS=r"""
const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);
for(const file of ['data','chem','solutions','questions'])vm.runInContext(fs.readFileSync('public/'+file+'.js','utf8'),c);
const all=vm.runInContext('buildQuestions()',c),out=new Map();
for(const q of all){if(q.graph)out.set(JSON.stringify(q.graph),{label:q.id+' '+q.v[1],graph:q.graph});
 for (const p of q.context?.inputs||[])if(p.graph&&!out.has(JSON.stringify(p.graph)))out.set(JSON.stringify(p.graph),{label:q.id+' prior '+p.formula,graph:p.graph});}
console.log(JSON.stringify([...out.values()]));
"""
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def mul(a,s):return a[0]*s,a[1]*s
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def dist(a,b):return math.hypot(*(sub(a,b)))
def point_line(p,a,b):
    d=sub(b,a);t=max(0,min(1,dot(sub(p,a),d)/(dot(d,d) or 1)))
    return dist(p,add(a,mul(d,t)))
def intersects(a,b,c,d):
    return cross(sub(b,a),sub(c,a))*cross(sub(b,a),sub(d,a))< -1e-7 and cross(sub(d,c),sub(a,c))*cross(sub(d,c),sub(b,c))< -1e-7
def vec(deg):return math.cos(math.radians(deg)),math.sin(math.radians(deg))
def angle(a):return math.degrees(math.atan2(a[1],a[0]))
def adiff(a,b):return abs((a-b+180)%360-180)
def key(g):return json.dumps(g,ensure_ascii=False,separators=(',',':'))
def neighbors(g):
    adj=[{} for _ in g['atoms']]
    for a,b,k in g['bonds']:adj[a][b]=adj[b][a]=k
    return adj
def cycles(adj):
    found=set()
    for root in range(len(adj)):
        def dfs(p):
            if len(p)>8:return
            for a in adj[p[-1]]:
                if a==root and len(p)>2 and p[1]<p[-1]:found.add(tuple(p))
                elif a>root and a not in p:dfs(p+[a])
        dfs([root])
    return sorted(found,key=lambda c:(len(c),c))
def ring_poly(r,start,theta,center=(0,0)):
    rad=1/(2*math.sin(math.pi/len(r)))
    return {a:add(center,mul(vec(theta+360*(j-r.index(start))/len(r)),rad)) for j,a in enumerate(r)}
def longest_path(g,adj):
    paths=[]
    for start in range(len(adj)):
        def dfs(p):
            if len(adj[p[-1]])==1 and len(p)>1:paths.append(p)
            for j in adj[p[-1]]:
                if j not in p:dfs(p+[j])
        if len(adj[start])==1:dfs([start])
    # The carbon skeleton takes priority over terminal carbonyl O in a length tie.
    def rank(p):
        return (len(p),sum(g['atoms'][i]=='C' for i in p),
                -sum(g['atoms'][i]=='O' and len(adj[i])==1 and list(adj[i].values())[0]==2 for i in p),
                tuple(-i for i in p))
    return max(paths,key=rank)
def chain(g,adj,path,flip=1):
    p={path[0]:(0,0)};heading=30*flip
    for j,(a,b) in enumerate(zip(path,path[1:])):
        if j and adj[path[j-1]][a]!=3 and adj[a][b]!=3:heading=-heading
        p[b]=add(p[a],vec(heading))
    return p
def score(g,adj,p):
    # Heavy penalties for crossed bonds, near atom overlaps and bonds obscuring atoms.
    v=0
    edges=[(a,b,k) for a,b,k in g['bonds'] if a in p and b in p]
    ids=list(p)
    for i,a in enumerate(ids):
        for b in ids[i+1:]:
            if b in adj[a]:continue
            d=dist(p[a],p[b])
            if d<.87:v+=3000*(.87-d)**2+15
            elif d<1.06:v+=4*(1.06-d)
    for i,(a,b,k) in enumerate(edges):
        for c,d,_ in edges[i+1:]:
            if len({a,b,c,d})==4 and intersects(p[a],p[b],p[c],p[d]):v+=10000
        for c in ids:
            if c not in (a,b):
                d=point_line(p[c],p[a],p[b])
                if d<.62:v+=3000*(.62-d)**2+10
    for a in ids:
        near=[(b,k,angle(sub(p[b],p[a]))) for b,k in adj[a].items() if b in p]
        degree=len(adj[a]); ideal=180 if any(k==3 for k in adj[a].values()) else (90 if degree>=4 else 120)
        for i,(_,k,t) in enumerate(near):
            for _,l,u in near[i+1:]:
                delta=adiff(t,u)
                if delta<40:v+=1000+(40-delta)*10
                if ideal==90:
                    # Opposite directions are fine for tetrahedral centers in 2-D.
                    diff=min(abs(delta-90),abs(delta-180))
                else:diff=abs(delta-ideal)
                v+=diff*diff*.002
    xs=[q[0] for q in p.values()];ys=[q[1] for q in p.values()]
    # Prefer a broad horizontal structure without forcing unnatural geometry.
    v+=(max(ys)-min(ys))*.55+(max(xs)-min(xs))*.045
    return v
def solve(g):
    adj=neighbors(g);rs=cycles(adj)
    if len(rs)>1:
        # Two-ring cases in this bank: phthalide (fused benzene/lactone) and
        # benzyl cyclohexyl ether. Preserve exact, non-crossing ring geometry.
        if g['atoms']==['O','C','O','C','C','C','C','C','C','C'] and len(g['bonds'])==11:
            # Aromatic ring, shared vertical edge 4--9; fused five-membered ring left.
            p={4:(0,-.5),9:(0,.5),5:(.866,-1),6:(1.732,-.5),7:(1.732,.5),8:(.866,1)}
            # 9->1->2->3->4 completes a regular pentagon.
            q=p[9]
            for a,t in [(1,162),(2,234),(3,306),(4,18)]:
                q=add(q,vec(t));p[a]=q
            p[0]=add(p[1],vec(90))
            return p
        # side-by-side two cyclohexane rings; bridge uses a three-bond zigzag.
        if len(g['atoms'])==14 and len(g['bonds'])==15:
            first=next(r for r in rs if 0 in r);second=next(r for r in rs if 8 in r)
            p=ring_poly(first,5,0);p[6]=add(p[5],vec(0));p[7]=add(p[6],vec(-60));p[8]=add(p[7],vec(0))
            p.update(ring_poly(second,8,180,add(p[8],(1,0))))
            return p
        raise ValueError('unexpected multiring graph')
    if rs:
        r=rs[0]
        # Largest substituent extends to the right, except ortho/para cases where
        # either side is equivalent. Preserve a standard regular ring.
        def count(root,prev):
            return 1+sum(count(a,root) for a in adj[root] if a!=prev and a not in r)
        anchor=max(r,key=lambda a:sum(count(b,a) for b in adj[a] if b not in r))
        starts=[ring_poly(r,anchor,t) for t in (0,60,-60,180,120,-120,30,-30,90,-90)]
    else:
        path=longest_path(g,adj)
        starts=[chain(g,adj,path,1),chain(g,adj,path,-1)]
    states=starts
    while len(states[0])<len(adj):
        expanded=[]
        for p in states:
            # Attach all branches to the already placed scaffold, one at a time.
            # Place longest remaining branches first for a consistently open shape.
            options=[(a,b) for a in p for b in adj[a] if b not in p]
            def depth(b,vis):
                return 1+max([depth(c,vis|{c}) for c in adj[b] if c not in vis]+[0])
            a,b=max(options,key=lambda ab:(depth(ab[1],set(p)|{ab[1]}),len(adj[ab[1]]),-ab[0],-ab[1]))
            old=[angle(sub(p[c],p[a])) for c in adj[a] if c in p]
            order=adj[a][b]
            possible=set(x for x in range(-180,180,30))
            for t in old:
                offsets=[180] if order==3 or any(k==3 for k in adj[a].values()) else [60,-60,90,-90,120,-120,180]
                possible.update((t+o+180)%360-180 for o in offsets)
            if len(old)==2:
                va=vec(old[0]);vb=vec(old[1]);s=add(va,vb)
                if math.hypot(*s)>0.01:possible.add(angle(mul(s,-1)))
            for t in possible:
                if any(adiff(t,u)<42 for u in old):continue
                if any(k==3 for k in adj[a].values()) and len(old) and adiff(t,old[0])<179.9:continue
                pp=p|{b:add(p[a],vec(t))}
                expanded.append((score(g,adj,pp),pp))
        expanded.sort(key=lambda x:x[0])
        # Avoid duplicate layouts holding identical points due to angle arithmetic.
        seen=set();states=[]
        for s,p in expanded:
            k=tuple((i,round(x,4),round(y,4)) for i,(x,y) in sorted(p.items()))
            if k not in seen:seen.add(k);states.append(p)
            if len(states)>=60:break
        if not states:raise ValueError('no layout')
    p=min(states,key=lambda p:score(g,adj,p))
    # Mirror to put the longest open chain ending in a heteroatom on the right.
    return p

def verify(g,p):
    assert len(p)==len(g['atoms'])
    adj=neighbors(g)
    for a,b,k in g['bonds']:assert .82<dist(p[a],p[b])<1.18,(a,b,dist(p[a],p[b]))
    for a,b,k in g['bonds']:
        for c,d,l in g['bonds']:
            if len({a,b,c,d})==4:assert not intersects(p[a],p[b],p[c],p[d]),(a,b,c,d)
        for c in p:
            if c not in (a,b):assert point_line(p[c],p[a],p[b])>.47,(a,b,c)
    for a in p:
        for b in p:
            if a<b:assert dist(p[a],p[b])>.67,(a,b)
    for a in p:
        if len(adj[a])==2 and 3 in adj[a].values():
            b,c=adj[a];assert adiff(angle(sub(p[b],p[a])),angle(sub(p[c],p[a])))>178,(a,b,c)
def main():
    mols=json.loads(subprocess.check_output(['node','-e',JS],cwd=ROOT))
    data={};report=[]
    for i,m in enumerate(mols):
        g=m['graph'];p=solve(g)
        try:verify(g,p)
        except AssertionError as e:raise AssertionError((i,m['label'],e)) from e
        # Normalize to unit-length rounded coordinates, centered at the origin.
        cx=(max(x for x,y in p.values())+min(x for x,y in p.values()))/2
        cy=(max(y for x,y in p.values())+min(y for x,y in p.values()))/2
        coords=[[round(p[j][0]-cx,4),round(p[j][1]-cy,4)] for j in range(len(p))]
        data[key(g)]=coords;report.append({'label':m['label'],'graph':g,'coords':coords})
    output='// Generated by scripts/make_depictions.py; fixed, verified 2-D structures.\nconst moleculeLayouts = new Map('+json.dumps(list(data.items()),ensure_ascii=False,separators=(',',':'))+');\n'
    (ROOT/'public/depictions.js').write_text(output)
    Path('/tmp/depiction-audit.json').write_text(json.dumps(report,ensure_ascii=False))
    print('Generated and geometry-checked',len(data),'unique molecular graphs')
if __name__=='__main__':main()
