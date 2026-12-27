import json,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from chemgrade import equal_graph
keys=json.loads((ROOT/'keys.json').read_text())
graphs=[g for g in keys.values() if isinstance(g,dict)]
assert len(graphs)==97
for g in graphs:
    n=len(g['atoms'])
    alt={'atoms':g['atoms'][::-1],'bonds':[[n-a-1,n-b-1,k] for a,b,k in g['bonds'][::-1]]}
    assert equal_graph(g,alt)
    assert not equal_graph(g,{'atoms':g['atoms'],'bonds':g['bonds'][1:]})
assert equal_graph({'atoms':['C']*6,'bonds':[[i,(i+1)%6,1+i%2] for i in range(6)]},
                   {'atoms':['C']*6,'bonds':[[i,(i+1)%6,4] for i in range(6)]})
assert not equal_graph({'atoms':['C'],'bonds':[[0,0,1]]},graphs[0])
print('PASS 97 graphs, order invariance, missing bonds, benzene equivalence, malformed input')
