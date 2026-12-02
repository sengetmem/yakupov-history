import{i as e,l as t,u as n}from"./index-rtWD1GH3.js";import{A as r,F as i,S as a,_ as o,j as s,n as c,w as l}from"./three.module-JEdSGeKu.js";var u=n(t(),1),d=e(),f=`
  varying vec2 uv0;
  void main() {
    uv0 = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,p=`
  varying vec2 uv0;
  uniform vec2 resolution;
  uniform vec2 pointer;
  uniform float seconds;
  uniform float progress;

  float hash(vec2 p) {
    vec3 n = fract(vec3(p.xyx) * 0.1031);
    n += dot(n, n.yzx + 33.33);
    return fract((n.x + n.y) * n.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), u.x), u.y);
  }

  float drift(vec2 p) {
    return 0.62 * noise(p) + 0.26 * noise(p * 2.17 + 3.1)
      + 0.12 * noise(p * 4.12 - 2.7);
  }

  void main() {
    vec2 p = (uv0 - 0.5) * vec2(clamp(resolution.x / resolution.y, 0.68, 2.1), 1.0);
    float t = seconds * 0.098;
    vec2 phase = vec2(t * 0.29, -t * 0.22);
    vec2 fold = p + (pointer - 0.5) * 0.12;
    fold += 0.43 * vec2(drift(p * 2.4 + phase), drift(p.yx * 2.1 - phase.yx)) - 0.2;

    vec2 greenFrom = vec2(-0.49 + progress * 0.47, 0.29);
    vec2 bronzeFrom = vec2(0.64 - progress * 0.91, -0.29 + progress * 0.58);
    float green = exp(-2.8 * dot(fold - greenFrom, fold - greenFrom));
    float bronze = exp(-3.9 * dot(fold - bronzeFrom, fold - bronzeFrom));
    float surface = drift(fold * 4.2 + vec2(-t * 0.38, t * 0.71));
    float veil = smoothstep(0.29, 0.77, surface);
    float edge = smoothstep(0.67, 0.81, surface) * (1.0 - smoothstep(0.81, 0.94, surface));
    float vignette = 1.0 - 0.29 * smoothstep(0.2, 0.79, length(uv0 - 0.5));

    vec3 ink = vec3(0.065, 0.084, 0.077);
    vec3 jade = vec3(0.108, 0.253, 0.197);
    vec3 copper = vec3(0.268, 0.145, 0.070);
    vec3 color = ink
      + jade * green * (0.82 - 0.49 * progress) * (0.54 + 0.55 * veil)
      + copper * bronze * (0.28 + 0.73 * progress) * (0.54 + 0.7 * veil)
      + vec3(0.088, 0.052, 0.019) * edge * (0.32 + bronze * 0.68);

    float grain = (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.019;
    gl_FragColor = vec4(color * vignette + grain, 1.0);
  }
`;function m({progress:e}){let t=(0,u.useRef)(null),[n,m]=(0,u.useState)(!1);return(0,u.useEffect)(()=>{let n=t.current;if(!n)return;let u=document.createElement(`canvas`),d=u.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,powerPreference:`low-power`});if(!d)return;let h;try{h=new c({canvas:u,context:d,alpha:!1,antialias:!1,depth:!1,powerPreference:`low-power`})}catch{return}let g=new r,_=new a(-1,1,1,-1,0,1),v=new l(2,2),y={resolution:{value:new i(1,1)},pointer:{value:new i(.5,.5)},progress:{value:e.get()},seconds:{value:0}},b=new s({uniforms:y,vertexShader:f,fragmentShader:p,depthTest:!1,depthWrite:!1}),x=new o(v,b);x.frustumCulled=!1,g.add(x),n.replaceChildren(u);let S=new i(.5,.5),C=0,w=0,T=!1,E=t=>{if(C=requestAnimationFrame(E),w&&t-w<30)return;let n=w?Math.min((t-w)/1e3,.08):0;w=t,y.seconds.value+=n,y.progress.value=e.get(),y.pointer.value.lerp(S,.07),h.render(g,_)},D=()=>{cancelAnimationFrame(C),w=0,!document.hidden&&!T&&(C=requestAnimationFrame(E))},O=()=>{let e=Math.max(1,Math.round(n.clientWidth*.66)),t=Math.max(1,Math.round(n.clientHeight*.66));h.setSize(e,t,!1),y.resolution.value.set(e,t),!T&&!document.hidden&&h.render(g,_)},k=e=>{e.pointerType===`mouse`&&S.set(e.clientX/innerWidth,1-e.clientY/innerHeight)},A=e=>{e.preventDefault(),T=!0,m(!1),D()},j=()=>{T=!1,O(),D(),m(!0)},M=new ResizeObserver(O);return M.observe(n),document.addEventListener(`visibilitychange`,D),window.addEventListener(`pointermove`,k,{passive:!0}),u.addEventListener(`webglcontextlost`,A),u.addEventListener(`webglcontextrestored`,j),O(),D(),m(!0),()=>{cancelAnimationFrame(C),M.disconnect(),document.removeEventListener(`visibilitychange`,D),window.removeEventListener(`pointermove`,k),u.removeEventListener(`webglcontextlost`,A),u.removeEventListener(`webglcontextrestored`,j),v.dispose(),b.dispose(),h.dispose(),u.remove()}},[e]),(0,d.jsx)(`div`,{ref:t,className:`room-light-shader`,"data-ready":n})}export{m as default};