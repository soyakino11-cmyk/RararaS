// 3D の島。正解が増えると木が育ち、フラスコが満ち、クリアした回の旗が立つ。石碑を押すとその回へ。
let isle=null
function mountIsle(host){
 if(!window.THREE)return
 const T=THREE,still=matchMedia('(prefers-reduced-motion:reduce)').matches
 if(!isle)try{isle=makeIsle(T,still)}catch(e){isle=false}
 if(!isle)return
 host.replaceChildren(isle.canvas);isle.attach(host)
}
function makeIsle(T,still){
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-label','回せる島の模型。石碑を押すと各回へ')
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true});R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,100),G=new T.Group();S.add(G)
 // 光はキーライト1つと間接光だけ
 const sun=new T.DirectionalLight('#fff0cf',1.25);sun.position.set(-7,10,6);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,new T.HemisphereLight('#bff3ff','#3f8f86',.62))
 const M=(c,o={})=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.85,flatShading:true,...o})
 const add=(g,m,x=0,y=0,z=0,p=G)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
 const blob=(r1,r2,h,n)=>{const g=new T.CylinderGeometry(r1,r2,h,n,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.07*Math.sin(a*3+1)+.05*Math.sin(a*5);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();return g}
 const U={t:{value:0}},sea=new T.Mesh(new T.CircleGeometry(5.6,72),new T.ShaderMaterial({transparent:true,uniforms:U,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`precision highp float;varying vec2 v;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.3,345.4));p+=dot(p,p+34.3);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(v),a=atan(v.y,v.x);float k=1.+.07*sin(-a*3.+1.)+.05*sin(-a*5.);float d=r/k-3.05;vec3 c=mix(vec3(.36,.93,.87),vec3(.04,.42,.52),smoothstep(0.,1.9,d));float w=n(v*2.4+t*.25)+.5*n(v*5.-t*.3);c+=pow(1.-abs(w-.75),14.)*.28;c=mix(c,vec3(1.),smoothstep(.07,.0,abs(d-.12-.07*sin(t*1.1+n(v*2.)*5.)))*.8);gl_FragColor=vec4(c,smoothstep(5.55,4.7,r)*.96);}`}))
 sea.rotation.x=-Math.PI/2;G.add(sea)
 add(blob(2.95,3.15,.32,40),M('#ffe0a0'),0,.1);add(blob(2.55,2.75,.3,40),M('#8fd368'),0,.36);add(blob(1.55,1.9,.3,26),M('#79c25a'),-.45,.62,-.45)
 const cone=(x,z,r,h)=>{add(new T.ConeGeometry(r,h,7),M('#4f9d92'),x,.5+h/2,z).rotation.y=x;const c=add(new T.ConeGeometry(r*.4,h*.4,7),M('#f4fffc'),x,.5+h*.805,z);c.rotation.y=x};cone(-1.25,-1,1.05,2.5);cone(-.3,-1.45,.8,1.8);cone(-1.95,-.25,.6,1.15)
 // 研究所と大きなフラスコ
 add(new T.BoxGeometry(1.5,.7,1.05),M('#fff6dd'),.75,.86,-.25);add(new T.BoxGeometry(1.7,.12,1.25),M('#3f5c7c'),.75,1.26,-.25);add(new T.BoxGeometry(.26,.42,.04),M('#2a6176'),.4,.73,.29)
 for(const x of [.85,1.2])add(new T.BoxGeometry(.22,.22,.04),M('#ffd675',{emissive:'#ffb52e',emissiveIntensity:.55}),x,.92,.29)
 const prof=[[0,0],[.52,0],[.6,.06],[.57,.16],[.2,.82],[.19,1.18],[.25,1.22]].map(p=>new T.Vector2(...p));const glass=add(new T.LatheGeometry(prof,36),new T.MeshPhysicalMaterial({color:'#dffcff',transparent:true,opacity:.34,roughness:.05,clearcoat:1,side:2,depthWrite:false}),.75,1.33,-.25);glass.castShadow=false
 const liq=new T.Group();liq.position.set(.75,1.36,-.25);G.add(liq);const lm=new T.MeshStandardMaterial({roughness:.25,emissiveIntensity:.35})
 const bub=[...Array(7)].map((_,i)=>{const b=add(new T.SphereGeometry(.035+.012*(i%3),10,8),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.8}));b.castShadow=false;return b})
 // 木・雲
 const trunk=new T.CylinderGeometry(.035,.05,.22,6),leaf=new T.IcosahedronGeometry(.19,0),tm=M('#8a5a45'),lf=['#2f9a63','#58b957','#1f8467','#a5d65a'].map(c=>M(c)),trees=[]
 while(trees.length<34){const a=rnd()*6.28,r=.9+rnd()*1.55,x=Math.cos(a)*r,z=Math.sin(a)*r;if(x>-.25&&x<1.75&&z>-1&&z<.6||Math.hypot(x+1.25,z+1)<1.05||Math.hypot(x+.3,z+1.45)<.8||trees.some(t=>Math.hypot(t.position.x-x,t.position.z-z)<.32))continue;const t=new T.Group();t.position.set(x,.5,z);add(trunk,tm,0,.1,0,t);const c=lf[trees.length%4];add(leaf,c,0,.32,0,t);add(leaf,c,.02,.52,0,t).scale.setScalar(.72);t.rotation.y=a;t.s=.8+rnd()*.5;G.add(t);trees.push(t)}
 const clouds=[[-2.8,3.1,-1.6],[2.7,3.4,-2],[.4,3.9,-2.8]].map(([x,y,z])=>{const c=new T.Group();[[0,0,.4],[.42,-.05,.3],[-.4,-.06,.28]].forEach(([a,b,r])=>{add(new T.IcosahedronGeometry(r,1),M('#ffffff'),a,b,0,c).castShadow=false});c.position.set(x,y,z);G.add(c);return c})
 // 各回の石碑と旗
 const label=n=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fff6dd';g.fillRect(0,0,128,128);g.fillStyle='#104658';g.font='900 82px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,70);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
 const posts=units.map(([n],i)=>{const a=-.35+i/14*6.283,p=new T.Group();p.position.set(Math.cos(a)*2.62,.24,Math.sin(a)*2.62);const side=M('#e9dcb9'),face=new T.MeshStandardMaterial({map:label(n),roughness:.9});const box=new T.Mesh(new T.BoxGeometry(.4,.46,.12),[side,side,side,side,face,face]);box.position.y=.26;box.castShadow=true;p.add(box);const f=new T.Group();add(new T.CylinderGeometry(.018,.018,.8,6),M('#5b6b74'),.24,.42,0,f);const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.36,-.12);sh.lineTo(0,-.24);add(new T.ShapeGeometry(sh),M('#ff6856',{side:2}),.25,.82,0,f);p.add(f);p.rotation.y=Math.PI/2-a;box.userData.n=n;G.add(p);return {n,box,f}})
 let ry=-.25,rx=.44,vx=0,drag=null,moved=0,vis=false,raf=0,last=0,fill=0,goal=0,host=null
 const size=()=>{if(!host)return;const w=host.clientWidth,h=host.clientHeight;if(!w)return;R.setPixelRatio(Math.min(1.75,devicePixelRatio||1));R.setSize(w,h,false);cam.aspect=w/h;const need=4.05/Math.tan(15*Math.PI/180)/Math.min(1,cam.aspect*1.12);cam.position.set(0,need*Math.sin(.02),need);cam.updateProjectionMatrix();clouds.forEach(c=>{c.visible=w>480});go()}
 const refresh=()=>{const won=new Set(s.won);goal=won.size/all.length;const show=6+Math.round(goal*28);trees.forEach((t,i)=>{t.goal=i<show?t.s:0});posts.forEach(p=>{const q=by(p.n);p.f.visible=q.length>0&&q.every(x=>won.has(x.id))});if(still){fill=goal;trees.forEach(t=>t.scale.setScalar(t.goal||.0001))}}
 const fillUp=()=>{const y=.1+.68*fill,r0=.53,r1=mix2(.53,.2,Math.max(0,(y-.12)/.7));if(liq.y!==y){liq.y=y;liq.clear();const c=new T.Color(fill<.34?'#08cda9':fill<.7?'#8f83ff':'#ff8a5c').convertSRGBToLinear();lm.color.copy(c);lm.emissive.copy(c);const m=new T.Mesh(new T.CylinderGeometry(r1,r0,y,32),lm);m.position.y=y/2;liq.add(m)}}
 const frame=ms=>{raf=0;const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;if(!still)U.t.value+=dt;const t=U.t.value;if(!drag){ry+=vx;vx*=.94;if(!still)ry+=dt*.12}G.rotation.set(rx,ry,0,'XYZ');G.position.y=-.55+(still?0:.05*Math.sin(t*.9))
  fill+=(goal-fill)*Math.min(1,dt*2);if(Math.abs(goal-fill)<.001)fill=goal;fillUp()
  trees.forEach((q,i)=>{const k=q.scale.x+((q.goal||.0001)-q.scale.x)*Math.min(1,dt*3);q.scale.setScalar(k);q.rotation.z=.03*Math.sin(t*1.3+i)});clouds.forEach((c,i)=>{c.position.x+=dt*.06;if(c.position.x>4)c.position.x=-4});bub.forEach((b,i)=>{const k=(t*.35+i/7)%1;b.position.set(.75+.12*Math.sin(i*2+t),1.42+k*1.3,-.25+.1*Math.cos(i*3));b.material.opacity=.85*(1-k)});posts.forEach((p,i)=>p.f.children[1].rotation.y=.35*Math.sin(t*3+i))
  R.render(S,cam);if(vis&&!still)go()}
 const go=()=>{if(!raf)raf=requestAnimationFrame(frame)}
 const ray=new T.Raycaster(),hit=e=>{const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);return ray.intersectObjects(G.children,true).find(h=>h.object!==sea)?.object.userData.n}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];moved=0;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(!drag){canvas.style.cursor=hit(e)?'pointer':'grab';return}const dx=e.clientX-drag[0],dy=e.clientY-drag[1];moved+=Math.abs(dx)+Math.abs(dy);vx=dx*.007;ry+=vx;rx=Math.max(.2,Math.min(1.05,rx+dy*.005));drag=[e.clientX,e.clientY];go()}
 canvas.onpointerup=e=>{drag=null;if(moved<8){const n=hit(e);if(n)start(n)}};canvas.onpointercancel=()=>{drag=null}
 const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)go()}),ro=new ResizeObserver(size);io.observe(canvas)
 return {canvas,attach(h){host=h;ro.disconnect();ro.observe(h);refresh();size()}}
}
