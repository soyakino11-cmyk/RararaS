const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={};vm.createContext(ctx);
for(const f of ['data.js','chem.js','solutions.js','questions.js'])vm.runInContext(fs.readFileSync('public/'+f,'utf8'),ctx);
const all=vm.runInContext('buildQuestions()',ctx),regions=vm.runInContext('regions',ctx),match=vm.runInContext('sameMol',ctx),keys=JSON.parse(fs.readFileSync('keys.json','utf8'));
assert.equal(new Set(all.map(q=>q.id)).size,251);assert.equal(Object.keys(keys).length,all.length);
for(let q of all){assert(q.v[0]&&q.v[1]&&q.v[4],q.id);if(q.source)assert(fs.existsSync('public/'+q.source+'.webp'),q.id);if(q.sol)assert(regions[q.sol],q.id);
 if(q.kind==='choice'){assert.equal(new Set(q.v.slice(1,4)).size,3,q.id);assert.equal(keys[q.id],q.v[1]);}
 else{let g=q.graph,n=g.atoms.length,h={atoms:g.atoms.slice().reverse(),bonds:g.bonds.map(([a,b,k])=>[n-a-1,n-b-1,k])};assert(match(g,h),q.id);assert(match(g,keys[q.id]),q.id);assert(!match(g,{atoms:g.atoms,bonds:g.bonds.slice(1)}),q.id)}
}
let aromatic={atoms:Array(6).fill('C'),bonds:Array.from({length:6},(_,i)=>[i,(i+1)%6,4])};let alternating={atoms:aromatic.atoms,bonds:aromatic.bonds.map(([a,b],i)=>[a,b,1+i%2])};assert(match(alternating,aromatic));
const inline=fs.readFileSync('public/index.html','utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const elements={};const el=(id)=>elements[id]??={innerHTML:'',textContent:'',scrollIntoView(){},showModal(){},addEventListener(){},querySelectorAll(){return []},classList:{add(){}},dataset:{},value:''};
Object.assign(ctx,{localStorage:{},scrollTo(){},document:{getElementById:el,querySelector:()=>el('progress'),querySelectorAll:()=>[]},recordAnswer(){},console});
vm.runInContext(inline,ctx);
assert(el('app').innerHTML.includes('全251問'));
vm.runInContext('start(2)',ctx);assert(el('app').innerHTML.includes('構造式だけ')&&el('app').innerHTML.includes('基本問題'));
vm.runInContext("startMode(2,'basic','choice')",ctx);assert(el('app').innerHTML.includes('問1(1)'));
vm.runInContext("finishAnswer(false,'wrong')",ctx);assert(el('fb').innerHTML.includes('要復習に保存'));
vm.runInContext("review()",ctx);assert(el('app').innerHTML.includes('問1(1)'));
vm.runInContext("run([reviewList[0]],'復習・１問');finishAnswer(true,queue[0].v[1]);",ctx);assert.equal(vm.runInContext('s.miss.length',ctx),0);
vm.runInContext("startMode(2,'basic','draw');Object.assign(builder,queue[0].graph,{pos:solutionPositions(queue[0].graph)});submitStructure()",ctx);assert(el('fb').innerHTML.includes('正解　＋'));
vm.runInContext('chapterTest(13)',ctx);assert.equal(vm.runInContext('queue.length',ctx),10);assert.equal(vm.runInContext("queue.filter(q=>q.kind==='draw').length",ctx),3);

const contexts=vm.runInContext('reactionContext',ctx);
assert.equal(Object.keys(contexts).length,50);
for(const [id,c] of Object.entries(contexts)){
 const q=all.find(q=>q.id===id);assert(q&&q.context,id);assert(c.inputs.length&&c.target&&c.reagents,id);
 for(const input of c.inputs){
  assert(input.formula&&input.label,id);
  if(input.region)assert(regions[input.region],id);
  if(q.graph&&input.graph)assert(!match(q.graph,input.graph),'Context must not reveal the target structure: '+id);
 }
}
for(const [id,formula,target] of [
 ['bd10-38','OHC–(CH₂)₃–COOH','I ?'],
 ['bd10-37','HOOC–(CH₂)₃–','H ?'],
 ['bd10-39','HO–(CH₂)₄–','K ?'],
 ['bd4-10','p-(t-BuMe₂Si–O)','F ?'],
 ['bd9-34','オキシム','D ?'],
 ['bd8-27','Et₂C(OH)–C≡N','D ?']
]){
 vm.runInContext("run([all.find(q=>q.id==="+JSON.stringify(id)+")],'単問テスト')",ctx);
 const html=el('app').innerHTML;
 assert(html.includes('直前の化合物の構造式')&&html.includes(formula)&&html.includes(target),id);
 assert(html.indexOf('priorCard')<html.indexOf('sourceImg'),id);
}
vm.runInContext("run([all.find(q=>q.id==='bd5-16')],'復習・１問')",ctx);
assert(el('app').innerHTML.includes('逆算の手がかり'));
vm.runInContext("run([all.find(q=>q.id==='2-0')],'単問テスト')",ctx);
assert(!el('app').innerHTML.includes('priorCard'));
console.log('PASS 251 questions, 97 graphs, sources, answers, home, modes, draw grading, review, mixed test, 50 independent reaction contexts');

