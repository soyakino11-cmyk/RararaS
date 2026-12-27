"""Coordinate-independent graph grading for the same atom/bond model as chem.js."""
import re

def normalize(g):
    if not isinstance(g,dict): return None
    atoms,bonds=g.get("atoms"),g.get("bonds")
    if not isinstance(atoms,list) or not isinstance(bonds,list) or not 1<=len(atoms)<=64 or len(bonds)>120:return None
    if any(not isinstance(a,str) or not re.fullmatch(r'(C|N|O|S|P|F|Cl|Br|I|Si)[+-]?',a) for a in atoms):return None
    n=len(atoms);adj=[[0]*n for _ in atoms]
    for bond in bonds:
        if not isinstance(bond,list) or len(bond)!=3 or any(type(x)!=int for x in bond):return None
        a,b,k=bond
        if not(0<=a<n and 0<=b<n and a!=b and 1<=k<=4) or adj[a][b]:return None
        adj[a][b]=adj[b][a]=k
    # Only search bounded alternating six-membered carbon rings. The graph's maximum
    # degree is limited by chemistry; reject pathological inputs before searching.
    if any(sum(k!=0 for k in row)>6 for row in adj):return None
    arom=[]
    for start in range(n):
        if atoms[start]!='C':continue
        def visit(path):
            if len(path)==6:
                orders=[adj[a][path[(i+1)%6]] for i,a in enumerate(path)]
                if orders[0] in (1,2) and all(k==(orders[0] if i%2==0 else 3-orders[0]) for i,k in enumerate(orders)):arom.append(tuple(path))
                return
            for j in range(start+1,n):
                if atoms[j]=='C' and adj[path[-1]][j] in (1,2) and j not in path:visit(path+[j])
        visit([start])
    for cycle in arom:
        for i,a in enumerate(cycle):
            b=cycle[(i+1)%6];adj[a][b]=adj[b][a]=4
    return atoms,adj

def equal_graph(a,b):
    A,B=normalize(a),normalize(b)
    if not A or not B or len(A[0])!=len(B[0]):return False
    aa,am=A;ba,bm=B;n=len(aa)
    def signatures(atoms,mat):
        return [(atom,tuple(sorted((k,atoms[j]) for j,k in enumerate(mat[i]) if k))) for i,atom in enumerate(atoms)]
    sa,sb=signatures(aa,am),signatures(ba,bm)
    candidates=[[j for j,s in enumerate(sb) if s==sig] for sig in sa]
    if any(not row for row in candidates):return False
    order=sorted(range(n),key=lambda i:len(candidates[i]));assigned={};used=set();steps=0
    def search(d):
        nonlocal steps
        steps+=1
        if steps>150000:return False
        if d==n:return True
        i=order[d]
        for j in candidates[i]:
            if j in used or any(am[i][k]!=bm[j][v] for k,v in assigned.items()):continue
            assigned[i]=j;used.add(j)
            if search(d+1):return True
            del assigned[i];used.remove(j)
        return False
    return search(0)
