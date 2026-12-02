import{i as e,l as t,u as n}from"./index-rtWD1GH3.js";import{A as r,F as i,P as a,S as o,T as s,_ as c,b as l,f as u,i as d,j as f,l as p,p as m,t as h,u as g,w as _,x as v,y}from"./three.module-JEdSGeKu.js";import{n as b,r as x,t as S}from"./webgl-CPuJTXP7.js";var C=n(t(),1),ee=class extends r{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new d;e.deleteAttribute(`uv`);let t=new l({side:1}),n=new l,r=new s(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new c(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new m(e,n,6),o=new v;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let u=new c(e,w(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new c(e,w(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new c(e,w(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let h=new c(e,w(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let g=new c(e,w(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let _=new c(e,w(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function w(e){return new y({color:0,emissive:0xffffff,emissiveIntensity:e})}var T=e(),te=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,E=`
  varying vec2 vUv;
  uniform sampler2D map;
  uniform float imageAspect;
  uniform float viewAspect;
  uniform vec2 lens;
  uniform vec2 focus;
  uniform float radius;

  vec2 cover(vec2 uv) {
    float r = viewAspect / imageAspect;
    vec2 scale = r > 1.0 ? vec2(1.0, 1.0 / r) : vec2(r, 1.0);
    vec2 c = clamp(focus, scale * 0.5, 1.0 - scale * 0.5);
    return (uv - 0.5) * scale + c;
  }

  void main() {
    vec2 p = (vUv - lens) * vec2(viewAspect, 1.0);
    float d = length(p) / max(radius, 1e-4);
    vec3 color = texture2D(map, cover(vUv)).rgb;
    color = mix(vec3(dot(color, vec3(0.299, 0.587, 0.114))), color, 0.82) * 0.92;

    // мягкая тень от оправы на холсте
    float shadow = smoothstep(0.98, 1.06, d) * (1.0 - smoothstep(1.06, 1.5, d));
    color *= 1.0 - shadow * 0.32;

    if (d < 1.0) {
      // выпуклое стекло: сильное увеличение в центре, лёгкая дисторсия к краю
      float mag = mix(0.5, 0.82, d * d);
      vec3 glass = texture2D(map, cover(lens + (vUv - lens) * mag)).rgb;
      glass = mix(vec3(dot(glass, vec3(0.299, 0.587, 0.114))), glass, 1.05) * 1.06;
      glass *= vec3(1.02, 1.0, 0.95);
      // блик на стекле и затемнение у края, как у толстой линзы
      float streak = exp(-pow((p.x + p.y * 0.9) / radius + 0.45, 2.0) * 40.0) * smoothstep(1.0, 0.3, d) * 0.12;
      glass = glass * (1.0 - smoothstep(0.75, 1.0, d) * 0.22) + vec3(1.0, 0.96, 0.88) * streak;
      color = glass;
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;function D({asset:e}){let t=(0,C.useRef)(null),[n,s]=(0,C.useState)(!1);return(0,C.useEffect)(()=>{let n=t.current;if(!n)return;let d=document.createElement(`canvas`),m=b(d,{antialias:!0});if(!m)return;let v=!1,y=new r,C=new o(-1,1,1,-1,-10,10);C.position.z=5;let w=new h(m),T=new ee,D=w.fromScene(T,.04).texture;y.environment=D;let O=new g(`#ffe2b5`,2.4);O.position.set(-2,3,4),y.add(O);let k=new _(2,2),A={map:{value:null},imageAspect:{value:1280/820},viewAspect:{value:1},lens:{value:new i(.66,.55)},focus:{value:new i(.52,.55)},radius:{value:.2}},j=new f({uniforms:A,vertexShader:te,fragmentShader:E,depthTest:!1,depthWrite:!1}),M=new c(k,j);M.frustumCulled=!1,M.renderOrder=-1,y.add(M);let N=new l({color:`#b8904f`,metalness:1,roughness:.28}),P=new l({color:`#4a2c1a`,metalness:0,roughness:.55}),F=new a(1,.075,24,96),I=new a(.93,.025,12,96),L=new p(.07,.085,.32,24),R=new p(.085,.1,1.25,24),z=new p(.1,.06,.1,24),B=new u,V=new c(F,N),ne=new c(I,N);B.add(V,ne);let H=new u,U=new c(L,N);U.position.y=-1.2;let W=new c(R,P);W.position.y=-1.98;let G=new c(z,N);G.position.y=-2.65,H.add(U,W,G),H.rotation.z=.72,B.add(H),y.add(B);let K=new i(.66,.55),q=new i(.66,.55),J=-10,Y=.2,X=1,Z=()=>{let{clientWidth:e,clientHeight:t}=n;m.setSize(Math.max(1,e),Math.max(1,t),!1),X=e/Math.max(1,t),A.viewAspect.value=X,C.left=-X,C.right=X,C.updateProjectionMatrix(),Y=e<700?.19:.25},Q=e=>{let t=n.getBoundingClientRect(),r=1-(e.clientY-t.top)/t.height;if(r<0||r>1)return;let i=t.width<700?.08:.4;K.set(Math.min(.95,Math.max(i,(e.clientX-t.left)/t.width)),Math.min(.9,Math.max(.12,r))),J=performance.now()},re=x(n,(e,t)=>{performance.now()-J>3e3&&K.set(.64+Math.sin(e*.21)*.2,.55+Math.sin(e*.29+1)*.15);let n=A.lens.value;q.copy(n),n.lerp(K,1-Math.exp(-t*4));let r=Math.min(1,e/1.2),i=Y*(1-(1-r)**3);A.radius.value=i;let a=t?(n.x-q.x)/t:0,o=t?(n.y-q.y)/t:0;B.position.set((n.x*2-1)*X,n.y*2-1,1),B.scale.setScalar(i*2),B.rotation.y+=(Math.max(-.35,Math.min(.35,a*.9))-B.rotation.y)*.1,B.rotation.x+=(Math.max(-.35,Math.min(.35,-o*.9))-B.rotation.x)*.1,m.render(y,C)});S(e).then(e=>{if(v){e.dispose();return}let t=e.image;A.map.value=e,A.imageAspect.value=t.width/t.height,n.replaceChildren(d),Z(),s(!0)}).catch(()=>void 0);let $=new ResizeObserver(Z);return $.observe(n),window.addEventListener(`pointermove`,Q,{passive:!0}),()=>{v=!0,re(),$.disconnect(),window.removeEventListener(`pointermove`,Q),A.map.value?.dispose?.();for(let e of[k,j,N,P,F,I,L,R,z,D,w])e.dispose();m.dispose(),d.remove()}},[e]),(0,T.jsx)(`div`,{ref:t,className:`magnifier-hero`,"data-ready":n,"aria-hidden":`true`})}export{D as default};