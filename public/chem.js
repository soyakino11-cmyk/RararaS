// Minimal molecular graph engine: elements, charges, single/double/triple/aromatic bonds.
// Coordinate-independent matching. Hydrogens are implicit; stereochemistry is not graded.
function parseMol(smiles){
 const atoms=[],bonds=[],stack=[],rings={};let prev=-1,order=0,i=0;
 const link=(a,b,k)=>bonds.push([a,b,k||(/^[cnos]$/.test(atoms[a])&&/^[cnos]$/.test(atoms[b])?4:1)]);
 while(i<smiles.length){let c=smiles[i++];
  if(c==='('){stack.push(prev);continue}if(c===')'){prev=stack.pop();continue}
  if(c==='.') {prev=-1;continue}if('-=#:' .includes(c)){order={'-':1,'=':2,'#':3,':':4}[c];continue}
  if(/\d/.test(c)){if(rings[c]){let [a,k]=rings[c];link(a,prev,order||k);delete rings[c]}else rings[c]=[prev,order];order=0;continue}
  if(c==='['){let end=smiles.indexOf(']',i);if(end<0)throw Error('bad bracket');c=smiles.slice(i,end).replace(/H\d*/g,'');i=end+1}
  else if(/[A-Z]/.test(c)&&/[a-z]/.test(smiles[i]||'')&&['Cl','Br','Si'].includes(c+smiles[i]))c+=smiles[i++];
  if(!/^(?:C|N|O|S|P|F|Cl|Br|I|Si|c|n|o|s)(?:[+-])?$/.test(c))throw Error('bad atom '+c);
  const j=atoms.push(c)-1;if(prev>=0)link(prev,j,order);prev=j;order=0
 }
 if(stack.length||Object.keys(rings).length)throw Error('unclosed graph');
 return {atoms:atoms.map(x=>x[0].toUpperCase()+x.slice(1)),bonds};
}
function normalizedGraph(g){
 if(!g||!Array.isArray(g.atoms)||!Array.isArray(g.bonds)||g.atoms.length>64||g.bonds.length>120)return null;
 let atoms=g.atoms.slice(),N=atoms.length;
 if(!N||atoms.some(a=>typeof a!=='string'||!/^(C|N|O|S|P|F|Cl|Br|I|Si)[+-]?$/.test(a)))return null;
 let adj=Array.from({length:N},()=>Array(N).fill(0));
 for(const b of g.bonds){if(!Array.isArray(b)||b.length!==3||!b.every(Number.isInteger))return null;
  let [i,j,k]=b;if(i<0||j<0||i>=N||j>=N||i===j||k<1||k>4||adj[i][j])return null;adj[i][j]=adj[j][i]=k}
 // Recognize a Kekulé benzene ring as the same graph as the benzene tool.
 let aromatic=[];
 for(let start=0;start<N;start++)if(atoms[start]==='C'){
  function visit(path){let last=path.at(-1);
   if(path.length===6){let orders=path.map((a,i)=>adj[a][path[(i+1)%6]]);
    if(orders.every((x,i)=>x===(i%2?3-orders[0]:orders[0]))&&[1,2].includes(orders[0]))aromatic.push(path.slice());return}
   for(let j=start+1;j<N;j++)if(atoms[j]==='C'&&[1,2].includes(adj[last][j])&&!path.includes(j))visit([...path,j])
  }visit([start])
 }
 for(let cycle of aromatic)for(let i=0;i<6;i++){let a=cycle[i],b=cycle[(i+1)%6];adj[a][b]=adj[b][a]=4}
 return {atoms,adj};
}
function sameMol(g,h){
 let A=normalizedGraph(g),B=normalizedGraph(h);if(!A||!B||A.atoms.length!==B.atoms.length)return false;
 let n=A.atoms.length,signature=(G,i)=>G.atoms[i]+'|'+G.adj[i].map((k,j)=>k?k+G.atoms[j]:'').filter(Boolean).sort().join(',');
 let as=A.atoms.map((_,i)=>signature(A,i)),bs=B.atoms.map((_,i)=>signature(B,i));
 let candidates=as.map(s=>bs.map((b,j)=>b===s?j:-1).filter(j=>j>=0));
 if(candidates.some(c=>!c.length))return false;
 let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>candidates[i].length-candidates[j].length),map=Array(n).fill(-1),used=new Set(),steps=0;
 function match(d){if(++steps>150000)return false;if(d===n)return true;let i=order[d];
  for(let j of candidates[i])if(!used.has(j)&&map.every((v,k)=>v<0||A.adj[i][k]===B.adj[j][v])){map[i]=j;used.add(j);if(match(d+1))return true;used.delete(j);map[i]=-1}
  return false
 }return match(0)
}
const escChem=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function graphLabels(g){const sums=g.atoms.map(()=>0);for(let [a,b,k] of g.bonds){sums[a]+=k===4?1.5:k;sums[b]+=k===4?1.5:k}
 return g.atoms.map((a,i)=>{const m=a.match(/^([A-Za-z]+)([+-]?)$/),v={O:2,N:3,S:2,F:1,Cl:1,Br:1,I:1,P:3,C:4,Si:4}[m?.[1]]||0;
 if(m?.[1]==='C')return 'C'+(m[2]||'');
 let h=Math.max(0,Math.round(v+(m?.[2]==='+'?1:m?.[2]==='-'?-1:0)-sums[i]));
 return m?.[1]+(h?'H'+(h===1?'':h):'')+(m?.[2]||'')});
}
function chemSVG(g,pos,selected=-1,interactive=false){
 const col={O:'#bc3736',N:'#205ba5',F:'#13864d',Cl:'#13864d',Br:'#8e4a2d',I:'#693f92',S:'#9a751d',P:'#925419',Si:'#557585'};
 let labels=graphLabels(g),out='';
 for(let [a,b,k] of g.bonds){let [x,y]=pos[a],[u,v]=pos[b],len=Math.hypot(u-x,v-y)||1,dx=(u-x)/len,dy=(v-y)/len,trim=Math.min(13,len*.18),ax=x+dx*trim,ay=y+dy*trim,bx=u-dx*trim,by=v-dy*trim;
  if(interactive)out+=`<line data-bond="${a},${b}" x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="transparent" stroke-width="24"/>`;
  let offsets=k===1?[0]:k===2?[-3,3]:k===3?[-5,0,5]:[-3,3];
  for(let [i,o] of offsets.entries())out+=`<line ${interactive?'data-bond="'+a+','+b+'"':''} x1="${ax-dy*o}" y1="${ay+dx*o}" x2="${bx-dy*o}" y2="${by+dx*o}" stroke="#173f49" stroke-linecap="round" stroke-width="2.8" ${k===4&&i===1?'stroke-dasharray="6 5"':''}/>`
 }
 for(let i=0;i<g.atoms.length;i++){let [x,y]=pos[i],a=g.atoms[i],color=col[a.replace(/[+-]/g,'')]||'#153f47';
 out+=`<g ${interactive?'data-atom="'+i+'"':''}><circle cx="${x}" cy="${y}" r="${selected===i?17:11}" stroke="${selected===i?'#1a9d84':'none'}" stroke-width="2" fill="${selected===i?'#d2f6e9':'#fcfefd'}"/><text pointer-events="none" x="${x}" y="${y+5.5}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" fill="${color}" stroke="#fcfefd" stroke-width="3.5" paint-order="stroke" font-weight="700">${escChem(labels[i])}</text></g>`;
 }return out;
}
// A compact deterministic layout for model answers; the editor itself uses user-chosen coordinates.
function solutionPositions(g,w=480,h=230){
 let n=g.atoms.length,p=g.atoms.map((_,i)=>[w/2+90*Math.cos(i*2.399),h/2+80*Math.sin(i*2.399)]);
 let rings=[],adj=Array.from({length:n},()=>[]);
 for(let [a,b] of g.bonds){adj[a].push(b);adj[b].push(a)}
 for(let root=0;root<n;root++){function find(path){if(path.length>7)return;let a=path.at(-1);
  for(let b of adj[a]){if(b===root&&path.length>=3&&path[1]<a)rings.push(path.slice());else if(b>root&&!path.includes(b))find([...path,b])}
 }find([root])}
 rings.sort((a,b)=>a.length-b.length);let fixed=new Set();
 // Anchor one common ring to a regular polygon.
 if(rings.length){let r=rings[0],rad=45/(2*Math.sin(Math.PI/r.length));r.forEach((a,i)=>{p[a]=[w/2+rad*Math.cos(Math.PI*2*i/r.length),h/2+rad*Math.sin(Math.PI*2*i/r.length)];fixed.add(a)})}
 // Spring relaxation for side chains; uniform edge lengths, atom separation and centering.
 for(let t=0;t<300;t++){let f=Array.from({length:n},()=>[0,0]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let dx=p[j][0]-p[i][0],dy=p[j][1]-p[i][1],d=Math.hypot(dx,dy)||.1,mag=600/(d*d);f[i][0]-=dx/d*mag;f[i][1]-=dy/d*mag;f[j][0]+=dx/d*mag;f[j][1]+=dy/d*mag}
 for(let [a,b] of g.bonds){let dx=p[b][0]-p[a][0],dy=p[b][1]-p[a][1],d=Math.hypot(dx,dy)||.1,mag=(d-45)*.14;f[a][0]+=dx/d*mag;f[a][1]+=dy/d*mag;f[b][0]-=dx/d*mag;f[b][1]-=dy/d*mag}
 for(let i=0;i<n;i++)if(!fixed.has(i)){p[i][0]+=Math.max(-4,Math.min(4,f[i][0]+(w/2-p[i][0])*.002));p[i][1]+=Math.max(-4,Math.min(4,f[i][1]+(h/2-p[i][1])*.002))}
 }
 let xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2,scale=Math.min(1.5,(w-50)/(Math.max(...xs)-Math.min(...xs)||1),(h-35)/(Math.max(...ys)-Math.min(...ys)||1));
 return p.map(([x,y])=>[(x-cx)*scale+w/2,(y-cy)*scale+h/2]);
}
function graphAnswer(g){return `<svg class=chemAnswer viewBox="0 0 480 230" role=img aria-label="正解の結合構造">${chemSVG(g,solutionPositions(g))}</svg>`}
let builder;
function builderMarkup(){return `<div class="builder">
 <p class="builderHelp">原子を置く → 選択中の原子から空白をタップして結合。既存の原子をタップすると接続できます。H は自動補完。</p>
 <div class=chemControls id=atomTools>${['C','O','N','F','Cl','Br','I','S','P','Si','O-','N+'].map(a=>`<button class="chemTool" data-element="${a}" onclick="chooseElement('${a}')">${a}</button>`).join('')}</div>
 <div class=chemControls id=bondTools>${[[1,'— 単'],[2,'═ 二重'],[3,'≡ 三重']].map(([n,t])=>`<button class=chemTool data-order="${n}" onclick="chooseBond(${n})">${t}</button>`).join('')}<button class=chemTool id=ringTool onclick="chooseMode('benzene')">⌬ ベンゼン</button><button class=chemTool onclick="chooseMode('ring5')">五員環</button><button class=chemTool onclick="chooseMode('ring6')">六員環</button></div>
 <div class=chemControls><button class=mini onclick="builderUndo()">↶ 元に戻す</button><button class=mini onclick="chooseMode('move')">移動</button><button class=mini onclick="chooseMode('erase')">消しゴム</button><button class=mini onclick="builderDeselect()">選択解除</button><button class=mini onclick="builderReplace()">元素変更</button><button class=mini onclick="builderClear()">全消去</button></div>
 <svg id=chemPad viewBox="0 0 480 320" role=img aria-label="構造式を組み立てる作図欄"><defs><pattern id=chemDots width=16 height=16 patternUnits=userSpaceOnUse><circle cx=2 cy=2 r=1 fill="#c8e3de"/></pattern></defs><rect width=480 height=320 fill="url(#chemDots)"/><g id=chemDrawing></g></svg>
 <div class=row><small id=chemStatus aria-live=polite></small><button class=primary id=gradeBtn onclick="submitStructure()">採点する ✓</button></div><small>原子の種類・結合次数・結合関係を採点。R/S・E/Z・くさび結合は採点対象外。</small></div>`}
function initBuilder(){
 builder={atoms:[],bonds:[],pos:[],selected:-1,element:'C',order:1,mode:'draw',history:[],drag:null};
 let pad=document.getElementById('chemPad');
 pad.addEventListener('pointerdown',e=>{
  if(locked)return;e.preventDefault();let b=builder,pt=builderPoint(e),atom=e.target.closest('[data-atom]'),bond=e.target.closest('[data-bond]'),i=atom?+atom.dataset.atom:-1;
  if(i<0){let near=b.pos.findIndex(([x,y])=>Math.hypot(x-pt[0],y-pt[1])<16);if(near>=0)i=near}
  if(b.mode==='move'){if(i>=0){builderSnapshot();b.drag=i;pad.setPointerCapture(e.pointerId)}return}
  if(b.mode==='erase'){if(i>=0){builderSnapshot();b.atoms.splice(i,1);b.pos.splice(i,1);b.bonds=b.bonds.filter(([a,c])=>a!==i&&c!==i).map(([a,c,k])=>[a-(a>i),c-(c>i),k]);b.selected=-1}
   else if(bond){builderSnapshot();let [a,c]=bond.dataset.bond.split(',').map(Number);b.bonds=b.bonds.filter(([x,y])=>!((x===a&&y===c)||(x===c&&y===a)))}builderRender();return}
  if(b.mode.startsWith('ring')||b.mode==='benzene'){builderRing(pt,i);return}
  if(i>=0){if(b.selected===i)b.selected=-1;else if(b.selected<0)b.selected=i;else{builderSnapshot();let a=b.selected,edge=b.bonds.find(([x,y])=>(x===a&&y===i)||(y===a&&x===i));if(edge)edge[2]=b.order;else b.bonds.push([a,i,b.order]);b.selected=i}}
  else if(bond){builderSnapshot();let [a,c]=bond.dataset.bond.split(',').map(Number);let edge=b.bonds.find(([x,y])=>x===a&&y===c);if(edge)edge[2]=b.order}
  else{if(b.atoms.length>=48)return;builderSnapshot();let j=b.atoms.push(b.element)-1;b.pos.push(pt);if(b.selected>=0)b.bonds.push([b.selected,j,b.order]);b.selected=j}
  builderRender()
 });
 pad.addEventListener('pointermove',e=>{if(!locked&&builder.drag!==null){builder.pos[builder.drag]=builderPoint(e);builderRender()}});
 pad.addEventListener('pointerup',()=>builder.drag=null);pad.addEventListener('pointercancel',()=>builder.drag=null);
 builderRender()
}
function builderPoint(e){let pad=document.getElementById('chemPad'),p=pad.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(pad.getScreenCTM().inverse());return [Math.max(19,Math.min(461,p.x)),Math.max(19,Math.min(301,p.y))]}
function builderSnapshot(){let b=builder;b.history.push(JSON.stringify({atoms:b.atoms,bonds:b.bonds,pos:b.pos,selected:b.selected}));if(b.history.length>100)b.history.shift()}
function builderUndo(){if(locked||!builder.history.length)return;Object.assign(builder,JSON.parse(builder.history.pop()));builderRender()}
function chooseElement(a){if(locked)return;builder.element=a;builder.mode='draw';builderRender()}
function chooseBond(o){if(locked)return;builder.order=o;builder.mode='draw';builderRender()}
function chooseMode(m){if(locked)return;builder.mode=builder.mode===m?'draw':m;builderRender()}
function builderDeselect(){if(locked)return;builder.selected=-1;builderRender()}
function builderClear(){if(locked)return;builderSnapshot();builder.atoms=[];builder.bonds=[];builder.pos=[];builder.selected=-1;builderRender()}
function builderReplace(){if(locked||builder.selected<0)return;builderSnapshot();builder.atoms[builder.selected]=builder.element;builderRender()}
function builderRing(pt,clicked){let b=builder,n=b.mode==='ring5'?5:6;if(b.atoms.length+n>48)return;builderSnapshot();
 let radius=40,offset=b.atoms.length;let anchor=clicked>=0?clicked:b.selected;
 if(clicked>=0){pt=[Math.max(60,Math.min(420,b.pos[clicked][0]+84)),Math.max(60,Math.min(260,b.pos[clicked][1]))]}
 let cx=Math.max(54,Math.min(426,pt[0])),cy=Math.max(54,Math.min(266,pt[1]));
 let angle=anchor>=0?Math.atan2(b.pos[anchor][1]-cy,b.pos[anchor][0]-cx):Math.PI;
 for(let i=0;i<n;i++){let t=angle+2*Math.PI*i/n;b.atoms.push('C');b.pos.push([cx+radius*Math.cos(t),cy+radius*Math.sin(t)]);b.bonds.push([offset+i,offset+(i+1)%n,b.mode==='benzene'?4:1])}
 if(anchor>=0)b.bonds.push([anchor,offset,1]);b.selected=offset;b.mode='draw';builderRender()
}
function builderRender(){let b=builder;document.getElementById('chemDrawing').innerHTML=chemSVG(b,b.pos,b.selected,true);
 document.querySelectorAll('[data-element]').forEach(x=>x.classList.toggle('active',b.mode==='draw'&&x.dataset.element===b.element));
 document.querySelectorAll('[data-order]').forEach(x=>x.classList.toggle('active',b.mode==='draw'&&+x.dataset.order===b.order));
 document.getElementById('chemStatus').textContent=b.mode==='draw'?`${b.element}・${['','単結合','二重結合','三重結合'][b.order]} / ${b.atoms.length}原子 ${b.selected>=0?'（原子を選択中）':''}`:({erase:'消しゴム：原子・結合をタップ',move:'移動：原子をドラッグ',benzene:'ベンゼンを配置する位置をタップ',ring5:'五員環を配置する位置をタップ',ring6:'六員環を配置する位置をタップ'}[b.mode]||'');
 document.getElementById('gradeBtn').disabled=!b.atoms.length||locked
}
