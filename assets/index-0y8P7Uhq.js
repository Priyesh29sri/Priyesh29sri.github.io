(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var h=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),y=(e,t,n)=>e+(t-e)*n,V=(e,t,n)=>h((e-t)/(n-t)),X=e=>e*e*(3-2*e),i=e=>e*e*e*(e*(e*6-15)+10),a=e=>.5-.5*Math.cos(Math.PI*e),o=(e,t,n)=>e*(t/e)**+n,s=Math.PI*2,c=(e,t,n)=>X(V(e,t,n)),l=(...e)=>{let t=e.slice(1).map((t,n)=>(t[1]-e[n][1])/(t[0]-e[n][0])),n=e.map((n,r)=>r===0||r===e.length-1||t[r-1]*t[r]<=0?0:2*t[r-1]*t[r]/(t[r-1]+t[r]));return t=>{if(t<=e[0][0])return e[0][1];if(t>=e[e.length-1][0])return e[e.length-1][1];let r=e.findIndex(e=>e[0]>t)-1,i=e[r+1][0]-e[r][0],a=(t-e[r][0])/i;return(1+2*a)*(1-a)**2*e[r][1]+a*(1-a)**2*i*n[r]+a*a*(3-2*a)*e[r+1][1]+a*a*(a-1)*i*n[r+1]}},u=e=>{let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}},d={add:(e,t)=>e.map((e,n)=>e+t[n]),sub:(e,t)=>e.map((e,n)=>e-t[n]),mul:(e,t)=>e.map(e=>e*t),dot:(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],cross:(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],len:e=>Math.hypot(...e),norm:e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},mix:(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n)},f=(e,t,n=0)=>{let r=d.norm(d.sub(t,e)),i=d.norm(d.cross(r,Math.abs(r[1])>.9999999?[0,0,-1]:[0,1,0])),a=d.cross(i,r);if(n){let e=Math.cos(n),t=Math.sin(n);[i,a]=[d.add(d.mul(i,e),d.mul(a,t)),d.add(d.mul(a,e),d.mul(i,-t))]}return{eye:e,r:i,u:a,f:r}},p=(e,t,n)=>{let r=d.sub(t,e.eye),i=d.dot(r,e.f);return[d.dot(r,e.r)/i*n,d.dot(r,e.u)/i*n,i]},m=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,e=`
float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
vec3 lin(vec3 c){ return c*(c*(c*.305306 + .682171) + .0125229); }
float h11(float p){ p = fract(p*.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
float h31(vec3 q){ q = fract(q*.1031); q += dot(q, q.zyx + 31.32); return fract((q.x + q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz)*q.zy); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); vec2 e = vec2(1, 0);
  return mix(mix(mix(h31(i), h31(i + e.xyy), f.x), mix(h31(i + e.yxy), h31(i + e.xxy), f.x), f.y),
             mix(mix(h31(i + e.yyx), h31(i + e.xyx), f.x), mix(h31(i + e.yxx), h31(i + e.xxx), f.x), f.y), f.z); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i = 0; i < 5; i++){ s += a*vn(p); p = mat2(1.6,1.2,-1.2,1.6)*p + 7.1; a *= .5; } return s; }
float fbm3(vec3 p, int n){ float a = .5, s = 0.; for(int i = 0; i < n; i++){ s += a*vn3(p); p = p.yzx*2.03 + 3.17; a *= .5; } return s; }
`,g=`${m}out vec4 o;
uniform vec2 uR, uPtr; uniform float uT;
${e}
#define SCREEN ((gl_FragCoord.xy - .5*uR)/uR.y)
`,_=`${m}in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`,v=e=>{let t=e.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!t||!(t.getExtension(`EXT_color_buffer_float`)??t.getExtension(`EXT_color_buffer_half_float`)))return null;t.getExtension(`OES_texture_float_linear`);let n=t.getExtension(`KHR_parallel_shader_compile`),r=t.getExtension(`EXT_texture_filter_anisotropic`),i=(e,r=_,i=``)=>{let a=t.createProgram(),o=[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,e]].map(([e,n])=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),t.attachShader(a,r),r});t.bindAttribLocation(a,0,`p`),t.linkProgram(a);let s=!1,c=new Map,l=()=>{if(s=!0,t.getProgramParameter(a,t.LINK_STATUS))return;let e=o.map(e=>t.getShaderInfoLog(e)).join(`
`)+t.getProgramInfoLog(a);throw Error(`Shader ${i}: ${e}`)},u=e=>{let n=c.get(e);return n===void 0&&c.set(e,n=t.getUniformLocation(a,e)),n};return{ready:()=>s||!n||t.getProgramParameter(a,n.COMPLETION_STATUS_KHR),use(e,n){if(s||l(),t.useProgram(a),n){let e=0;for(let r in n)t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,n[r]?.tex??n[r]),t.uniform1i(u(r),e++)}for(let n in e){let r=e[n],i=u(n);i!==null&&(typeof r==`number`?t.uniform1f(i,r):r.length===2?t.uniform2f(i,r[0],r[1]):r.length===3?t.uniform3f(i,r[0],r[1],r[2]):r.length===4&&!r.buffer?t.uniform4f(i,r[0],r[1],r[2],r[3]):n.endsWith(`4`)?t.uniform4fv(i,r):n.endsWith(`3`)?t.uniform3fv(i,r):t.uniform1fv(i,r))}return this}}},a=t.createVertexArray();return t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),{gl:t,canvas:e,program:i,fill:()=>{t.bindVertexArray(a),t.drawArrays(t.TRIANGLES,0,3)},instances:(e,n)=>{let r=t.createVertexArray();t.bindVertexArray(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let i=e.map(([e,n,r])=>{let i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,r,r.moving?t.DYNAMIC_DRAW:t.STATIC_DRAW),t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,t.FLOAT,!1,0,0),t.vertexAttribDivisor(e,1),i});return{update(e,n){t.bindBuffer(t.ARRAY_BUFFER,i[e]),t.bufferSubData(t.ARRAY_BUFFER,0,n)},draw(e=n){t.bindVertexArray(r),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,e)}}},picture:(e,{wrap:n=`clamp`,mips:i=!0}={})=>{let a=t.createTexture(),o={clamp:t.CLAMP_TO_EDGE,mirror:t.MIRRORED_REPEAT,repeat:t.REPEAT}[n];return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,o),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,o),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,i?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),i&&(r&&t.texParameterf(t.TEXTURE_2D,r.TEXTURE_MAX_ANISOTROPY_EXT,4),t.generateMipmap(t.TEXTURE_2D)),{tex:a,w:e.width,h:e.height}},numbers:(e,n,r=1)=>{let i=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,n,r,0,t.RGBA,t.FLOAT,e);for(let[e,n]of[[`MIN_FILTER`,`LINEAR`],[`MAG_FILTER`,`LINEAR`],[`WRAP_S`,`CLAMP_TO_EDGE`],[`WRAP_T`,`CLAMP_TO_EDGE`]])t.texParameteri(t.TEXTURE_2D,t[`TEXTURE_${e}`],t[n]);return{tex:i,w:n,h:r}},layer:(e,n,{format:i=t.RGBA16F,mips:a=!1}={})=>{let o=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,o),t.texStorage2D(t.TEXTURE_2D,a?Math.floor(Math.log2(Math.max(e,n)))+1:1,i,e,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,a?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,a?t.REPEAT:t.CLAMP_TO_EDGE),a&&r&&t.texParameterf(t.TEXTURE_2D,r.TEXTURE_MAX_ANISOTROPY_EXT,8);let s=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,s),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0),{tex:o,fbo:s,w:e,h:n,finish(){t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,o),t.generateMipmap(t.TEXTURE_2D)},free(){t.deleteTexture(o),t.deleteFramebuffer(s)}}},target:n=>{t.bindFramebuffer(t.FRAMEBUFFER,n?n.fbo:null),t.viewport(0,0,n?n.w:e.width,n?n.h:e.height)},blend:e=>{if(!e)return t.disable(t.BLEND);t.enable(t.BLEND),t.blendFunc(t.ONE,e===`over`?t.ONE_MINUS_SRC_ALPHA:t.ONE)},HEAD:m}},t=`${m}out vec4 o;${e}`,b=`${t}
uniform sampler2D tA; uniform vec2 uR, uPx, uPart, uEdge; uniform float uFirst;
// alpha above 1 marks lettering in the picture: it must not glow like a star
vec3 s(vec2 a){ vec4 t = texture(tA, min(gl_FragCoord.xy/uR*uPart + a*uPx, uEdge)); if(any(isnan(t)) || any(isinf(t))) return vec3(0.); return clamp(t.rgb - max(t.a - 1., 0.)*uFirst*vec3(1.62, 1.53, 1.41), 0., 60.); }
void main(){
  vec3 c = s(vec2(0.))*.125 + (s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))*.125
    + (s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2)))*.03125
    + (s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)))*.0625;
  o = vec4(c, 1.);
}`,x=`${t}
uniform sampler2D tA; uniform vec2 uR, uPx, uPart, uEdge; uniform float uK;
vec3 s(float x, float y){ return texture(tA, min(gl_FragCoord.xy/uR*uPart + vec2(x, y)*uPx, uEdge)).rgb; }
void main(){ o = vec4(uK*(s(-1.,-1.) + s(1.,-1.) + s(-1.,1.) + s(1.,1.) + 2.*(s(-1.,0.) + s(1.,0.) + s(0.,-1.) + s(0.,1.)) + 4.*s(0.,0.))/16., 1.); }`,S=`${t}
uniform sampler2D tA, tB; uniform vec2 uR, uLensAt, uRushAt, uPartA, uEdgeA, uPartB, uEdgeB; uniform float uSeed, uLevels, uLens, uRush, uGlow, uDim; uniform vec4 uShadeA, uShadeB, uShade;
// 1 behind the words, and from there an even fade that ends "reach" screen heights away
float inside(vec2 u, vec4 s, float reach){ float far = min(length(max(abs(u - s.xy) - s.zw, 0.))/reach, 1.); return 1. - far*far*(3. - 2.*far); }
// light becomes a picture here
vec3 tone(vec3 c){
  float m = max(c.r, max(c.g, c.b));
  c = mix(c/max(m, 1e-5)*(1. - exp(-m*1.30)), 1. - exp(-c*1.30), .65);     // hot things go pale, not flat
  c = max(c - .0006, 0.);
  return mix(12.92*c, 1.055*pow(max(c, 1e-6), vec3(1./2.4)) - .055, step(.0031308, c));
}
// the same light behind words: less of it, and what is still bright there is held back
vec3 hush(vec3 c, float k){
  c *= 1. - k; float m = max(c.r, max(c.g, c.b));
  if(m > .06) c *= mix(1., (.06 + .16*(1. - exp((.06 - m)/.16)))/m, smoothstep(.1, .8, k));
  return tone(c);
}
vec3 ok(vec3 c){ return any(isnan(c)) || any(isinf(c)) ? vec3(0.) : c; }
vec3 look(vec2 k){ k = clamp(k, 0., 1.); return mix(ok(texture(tA, min(k*uPartA, uEdgeA)).rgb), texture(tB, min(k*uPartB, uEdgeB)).rgb/uLevels, uGlow); }
void main(){
  float asp = uR.x/uR.y; vec2 u = (gl_FragCoord.xy - .5*uR)/uR.y, v = u;
  // The visitor's pointer has a little unseen mass: whatever is behind it bends.
  float edge = 0.;
  if(uLens > .0005){
    vec2 d = u - uLensAt; float q = max(length(d), 1e-4), e = uLens*uLens;
    float pull = e/q*exp(-q*q/(uLens*uLens*22.));
    v = uLensAt + d/q*(q - min(pull, q*1.9));
  }
  vec2 k = vec2(v.x/asp, v.y) + .5; vec3 c;
  if(uRush > .001){                       // moving fast: light smears away from where we are heading
    c = vec3(0.); float w = 0.; float j = h21(gl_FragCoord.xy + uSeed*7.);
    vec2 a = vec2(uRushAt.x/asp, uRushAt.y) + .5;
    for(int i = 0; i < 9; i++){ float f = (float(i) + j)/9.; float g = 1. - .55*f; c += look(mix(k, a, f*uRush))*g; w += g; }
    c /= w;
  } else c = look(k);
  c *= uDim*(1. - .42*smoothstep(.30, 1.10, length(u*vec2(min(1., 1.5/asp), 1.02))));
  // Words can be read in front of anything: it is darker behind them. The two are mixed as the eye sees them,
  // after the film curve. Before it, bright places would change all at once and the shadow would have an edge.
  vec3 p = tone(c), q = max(p, 1e-4); float a = inside(u, uShadeA, uShade.z), b = inside(u, uShadeB, uShade.w);
  if(a*uShade.x > 0.) p *= mix(vec3(1.), hush(c, uShade.x)/q, a);
  if(b*uShade.y > 0.) p *= mix(vec3(1.), hush(c, uShade.y)/q, b);
  float g = h21(gl_FragCoord.xy + uSeed*vec2(17.31, 9.77)) + h21(gl_FragCoord.yx + uSeed*vec2(5.13, 23.9)) - 1.;
  o = vec4(clamp(p + g*(.007 + .017*sqrt(lum(p))*(1. - lum(p))), 0., 1.), 1.);
}`,C=e=>{let{gl:t,canvas:n}=e,r=e.program(b,void 0,`down`),i=e.program(x,void 0,`up`),a=e.program(S,void 0,`finish`),o=[],s=``,c=1,l=e=>({w:Math.max(2,Math.round(e.w*c)),h:Math.max(2,Math.round(e.h*c))}),u=e=>{let t=l(e);return{px:[1/e.w,1/e.h],part:[t.w/e.w,t.h/e.h],edge:[(t.w-.5)/e.w,(t.h-.5)/e.h]}},d=n=>{let r=l(n);return e.target(n),t.viewport(0,0,r.w,r.h),r};return{begin(r=1){c=r;let i=`${n.width}x${n.height}`;if(i!==s){s=i,o.forEach(e=>e.free()),o=[];let t=h(Math.floor(Math.log2(Math.min(n.width,n.height)))-2,4,8);for(let r=0;r<t;r++)o.push(e.layer(Math.max(2,n.width>>r),Math.max(2,n.height>>r)))}let a=d(o[0]);return t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),e.blend(`over`),[a.w,a.h]},end({seed:t=0,lens:s=0,lensAt:c=[0,0],rush:l=0,rushAt:f=[0,0],glow:p=.13,dim:m=1,shade:h=[]}){e.blend(null);for(let t=1;t<o.length;t++){let n=u(o[t-1]),i=d(o[t]);r.use({uR:[i.w,i.h],uPx:n.px,uPart:n.part,uEdge:n.edge,uFirst:t===1?.8:0},{tA:o[t-1]}),e.fill()}e.blend(`add`);for(let t=o.length-1;t>1;t--){let n=u(o[t]),r=d(o[t-1]);i.use({uR:[r.w,r.h],uPx:n.px,uPart:n.part,uEdge:n.edge,uK:.72},{tA:o[t]}),e.fill()}e.blend(null),e.target(null);let[g,_]=[u(o[0]),u(o[1])];a.use({uR:[n.width,n.height],uPartA:g.part,uEdgeA:g.edge,uPartB:_.part,uEdgeB:_.edge,uSeed:t%97,uLevels:(1-.72**(o.length-1))/.28,uLens:s,uLensAt:c,uRush:l,uRushAt:f,uGlow:p,uDim:m,uShadeA:h[0]?.box??[0,0,1,1],uShadeB:h[1]?.box??[0,0,1,1],uShade:[h[0]?.k??0,h[1]?.k??0,h[0]?.reach??1,h[1]?.reach??1]},{tA:o[0],tB:o[1]}),e.fill()}}},w=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec4 aStar; uniform vec2 uR; uniform float uTravel, uStretch, uShow; out vec2 q; flat out vec3 vC;
void main(){
  float z = fract(aStar.z - uTravel), a = .10 + 1.7*z, b = a + uStretch; vec2 s = aStar.xy/a, e = aStar.xy/b, d = s - e; float L = max(length(d), 1e-5); vec2 t = d/L, n = vec2(-t.y, t.x);
  float w = max(.0011*aStar.w/a*uR.y, .8)/uR.y, k = p.x*.5 + .5; vec2 at = mix(e - t*w, s + t*w, k) + n*p.y*w*2.; q = vec2(k, p.y*2.);
  vC = mix(vec3(1., .86, .70), vec3(.74, .86, 1.), fract(aStar.w*7.3))*uShow*smoothstep(1., .65, z)*smoothstep(.0, .06, z)*(.35 + .9*aStar.w)*min(1., .02/L + .30);
  gl_Position = dot(vC, vC) < 1e-6 ? vec4(9.) : vec4(at.x*2.*uR.y/uR.x, at.y*2., 0., 1.);
}`,T=`${m}in vec2 q; flat in vec3 vC; out vec4 o; void main(){ o = vec4(vC*exp(-q.y*q.y*1.4)*smoothstep(0., .5, q.x)*smoothstep(1., .96, q.x), 0.); }`,E=e=>{let t=u(11),n=new Float32Array(680);for(let e=0;e<170;e++){let r=t()*Math.PI*2,i=.09+.62*Math.sqrt(t());n.set([Math.cos(r)*i*1.3,Math.sin(r)*i,t(),.25+.75*t()**2],e*4)}let r=e.program(T,w,`rush`),i=e.instances([[1,4,n]],170);return{draw(t,{travel:n,stretch:a,show:o}){o<=.004||(e.blend(`add`),r.use({uR:t.R,uTravel:n,uStretch:a,uShow:o}),i.draw(),e.blend(`over`))}}},D=e=>{let t=e.getExtension(`EXT_disjoint_timer_query_webgl2`),n=[],r=[],i=null;return{works:!!t,begin(a){!t||i||r.length>5||(i={q:n.pop()??e.createQuery(),tag:a},e.beginQuery(t.TIME_ELAPSED_EXT,i.q))},end(){i&&=(e.endQuery(t.TIME_ELAPSED_EXT),r.push(i),null)},read(){let i=[];if(!t)return i;let a=e.getParameter(t.GPU_DISJOINT_EXT);for(;r.length&&e.getQueryParameter(r[0].q,e.QUERY_RESULT_AVAILABLE);){let{q:t,tag:o}=r.shift(),s=e.getQueryParameter(t,e.QUERY_RESULT)/1e6;!a&&s>0&&i.push([s,o]),n.push(t)}return i}}},O=[2.52,2.52,2.48,2.48,2.48,1.81,1.48,1.48,1.48,1.48,1.48,2.04,2.04,1.34,1.34,1.32,1.31,2.33,2.33,2.37,2.42,2.42,2.42,1.98,2.19,2.19,3.06,3.41,3.47,3.47,3.47,1.34,1.36,1.44,1.44,1.44,1.42,1.42,1.21,1,1.17,1.17,1.11,1.19,1.19,1.23,2.17,3.54,3.54,3.54,2.71,2.71,2.71,1.88,2.15,2.15,2.13,2.13,2.12,1.5,1.52,3.25,3.25,3.74,3.74,3.74,1.44,1.44,1.44,1.52,1.52,2.25,2.42,2.42,2.42,2.19,2.19,2.19,2.21,2.95,3.85,4.22,4.22,4.22,2.5,2.56,5.07,5.11,5.11,5.12,5.12,5.11,4.66,4.22,3.41,3.47,3.47,3.1,2.1,2.04,2.04,2.04,2.04,1.44,1.56,3.66,3.83,3.83,3.29,3.29,3.29],k=.45,A=e=>{let t=h(e/.3,0,O.length-1.001),n=Math.floor(t);return y(O[n],O[n+1],t-n)},ee=({floor:e=.4,enough:t=.8}={})=>{let n=1.6,r=0,i=1e3/60,a=0,o=0,s=0,c=0,l=[],u=0,d=(e,t,r)=>Math.sqrt(Math.max(0,r/(n*t)-k)/A(e));return{weigh:(e,t)=>((e,t,n)=>t*(k+A(e)*n*n))(e,t,a||1),learn(e,d,f){if(!(e>250)){if(l.push(e),l.length>=40){let e=l.sort((e,t)=>e-t)[14];e>6&&e<i&&(i=e),l.length=0}for(let[e,t]of d){let a=e/t;u=e>i*2.5?u+1:0,a<n?n=Math.max(r,n*.9+a*.1):u>2&&(n=Math.min(a,n*1.06))}c++,e>i*1.6&&o++,c<30||(o>(f?9:2)?(r=n*1.12,n=r*(o>9?1.2:1.04),s=0):o||(++s>3&&a<t&&(n=Math.max(r,n*.94)),s>60&&(r*=.9,s=4)),c=o=0)}},share(t,n){let r=d(t,n,i*.7);return r<.75&&i<13&&(r=Math.max(r,Math.min(1,d(t,n,Math.min(i*2,17)*.7)))),r=h(r,e,1),a?r<a?a=Math.max(r,a*.965):r>a*1.03&&(a=Math.min(r,a*1.008)):a=r,a},now:()=>({slow:n,limit:r,beat:i,share:a})}},j=[{id:`gap`,name:`The gap`,len:3.6,at:0},{id:`home`,name:`Home`,len:2,at:1.3},{id:`cliffs`,name:`The cliffs`,len:2.9,at:2.28},{id:`deepfield`,name:`The deep field`,len:2.6,at:1.55},{id:`cluster`,name:`The cluster`,len:3,at:1.92},{id:`pulsar`,name:`The pulsar`,len:2.8,at:2.14},{id:`darkmatter`,name:`Dark matter`,len:2.3,at:1.38},{id:`worlds`,name:`Five worlds`,len:2.9,at:1.75},{id:`puppis`,name:`The slow pulse`,len:2.4,at:1.38},{id:`return`,name:`The return`,len:4,at:3.7},{id:`orbit`,name:`The orbit`,len:4.4,at:1.5}],M={},N=0;for(let e of j)e.start=M[e.id]=N,N+=e.len;var te=e=>j.findLast(t=>e>=t.start-.25)??j[0],P=[[`gap`,.64,.3],[`gap`,2.35,.35],[`home`,1.3,.55],[`cliffs`,2.28,.7],[`deepfield`,.95,.2],[`deepfield`,1.6,.65],[`cluster`,.58,.2],[`cluster`,1.92,.7],[`pulsar`,1.02,.2],[`pulsar`,2.14,.65],[`darkmatter`,1.38,.65],[`worlds`,.74,.3],[`worlds`,1.74,.75],[`puppis`,.86,.2],[`puppis`,1.38,.6],[`return`,3.16,.2],[`return`,3.7,1.1],[`orbit`,1.5,.75],[`orbit`,2.32,.35],[`orbit`,2.68,.7]].map(([e,t,n])=>[M[e]+t,n]),F=100,I=[0];for(let e=0;e<Math.round(N*F);e++){let t=(e+.5)/F,n=1;for(let[e,r]of P){let i=Math.abs(t-e)/.17;i<1&&(n+=r/.17*(.5+.5*Math.cos(Math.PI*i)))}I.push(I[e]+n/F)}var ne=I[I.length-1],re=e=>{let t=h(e*F,0,I.length-1),n=Math.min(Math.floor(t),I.length-2);return y(I[n],I[n+1],t-n)},ie=e=>{let t=0,n=I.length-1;for(;n-t>1;){let r=t+n>>1;I[r]<=e?t=r:n=r}return(t+h((e-I[t])/(I[n]-I[t])))/F},L=[[`gap`,0],[`gap`,.6],[`gap`,2.36],[`home`,1.3],[`cliffs`,1.15],[`cliffs`,2.28],[`deepfield`,.95],[`deepfield`,1.6],[`cluster`,.6],[`cluster`,1.92],[`pulsar`,1],[`pulsar`,2.14],[`darkmatter`,1.38],[`worlds`,.74],[`worlds`,1.74],[`puppis`,1.38],[`return`,1.34],[`return`,3.16],[`return`,3.7],[`orbit`,1.5],[`orbit`,2.32],[`orbit`,4.4]].map(([e,t])=>M[e]+t),R=4.9,ae=l([0,R],[.55,7],[.85,7.85],[2.15,12.7],[2.55,13.9],[3.6,17.35],[4.35,20.7],[4.95,21.9],[5.45,24.4],[6.25,27.4]),oe=(e,{still:t})=>{let n=[...e.querySelectorAll(`[data-cue]`)].map(e=>{let[n,r,i,a]=e.dataset.cue.split(` `).map(t=>M[e.closest(`[data-place]`).dataset.place]+Number(t)),o=e.closest(`.block`),s={el:e,a:n,b:r,c:i,d:a,block:o,shown:-1,intro:e.dataset.intro?.split(` `).map(Number)},c=e.closest(`.say`);if(c&&!t){s.letters=[],s.words=0,s.pull=(o?.dataset.pull??`0 0`).split(` `).map(Number),s.storm=c.classList.contains(`storm`),s.beat=c.classList.contains(`beat`);let t=e.textContent;e.textContent=``;let n=document.createElement(`span`);n.className=`whole`,n.textContent=t;let r=document.createElement(`span`);r.setAttribute(`aria-hidden`,`true`),t.split(/([ \u00a0])/).forEach(e=>{if(e===` `||e===`\xA0`)return r.append(e);if(!e)return;let t=document.createElement(`span`);t.className=`w`;for(let n of e){let e=document.createElement(`span`);e.className=`l`,e.textContent=n,t.append(e),s.letters.push({el:e,word:s.words,x:0,y:0,r:Math.random()})}s.words++,r.append(t)}),e.append(n,r)}return s}),r=[...e.querySelectorAll(`.block, .where`)].map(e=>({el:e,box:null,a:0,soft:e.classList.contains(`where`),dark:Number(e.dataset.shade??.74),reach:Number(e.dataset.reach??.26)})),i=[...e.querySelectorAll(`[data-turn]`)].map(e=>({el:e,at:M[e.closest(`[data-place]`).dataset.place]+Number(e.dataset.turn),over:null})),a=1,o=(t,i)=>{a=i;for(let e of n)if(e.letters)for(let t of e.letters)t.el.style.transform=``;for(let t of e.querySelectorAll(`[data-place]`)){let e=Math.max(0,...[...t.querySelectorAll(`.where`)].map(e=>e.offsetHeight));t.style.setProperty(`--below`,`${e}px`)}for(let e of n)if(e.letters){e.size=parseFloat(getComputedStyle(e.el).fontSize)/a;for(let n of e.letters){let e=n.el.getBoundingClientRect();n.x=(e.left+e.width/2-t/2)/a,n.y=-(e.top+e.height/2-a/2)/a}}for(let e of r){let n=e.el.getBoundingClientRect();e.box={x:(n.left+n.width/2-t/2)/a,y:-(n.top+n.height/2-a/2)/a,w:n.width/a/2,h:n.height/a/2}}},s={x:0,y:0,w:1,h:1,k:0,reach:1};return{measure:o,cues:n,free(e,t,n,i){let a=1;for(let{a:o,box:s}of r){if(o<.01||!s)continue;let r=Math.max(Math.abs(e-s.x)-s.w-n,Math.abs(t-s.y)-s.h-i);a=Math.min(a,1-o*(1-h(r/.02)))}return a},draw(e,{time:o,film:c,storm:l=0,beat:u=0}){for(let e of r)e.a=0;for(let i of n){let n=V(e,i.a,i.b);i.intro&&(n=Math.min(n,V(c,...i.intro)));let s=V(e,i.c,i.d),d=X(n)*(1-X(s)),f=d>.001;if(!f&&i.shown===0)continue;let p=r.find(e=>e.el===(i.el.classList.contains(`where`)?i.el:i.block));p&&(p.a=Math.max(p.a,X(h(n*1.9))*(1-X(s))));let m=i.letters&&f&&(i.storm&&l>0||i.beat);if(i.shown!==d||m){if(i.shown=f?d:0,i.el.classList.toggle(`on`,d>.5),!i.letters)i.el.style.opacity=d.toFixed(3),i.el.style.transform=t||d===1?``:`translate3d(0, ${((1-X(n))*22-X(s)*16).toFixed(1)}px, 0)`;else if(i.el.style.opacity=+!!f,f)for(let e of i.letters){let t=X(h(n*(1+.16*i.words)-.16*e.word)),r=i.pull[0]-e.x,c=i.pull[1]-e.y,d=1/(1+(r/.34)**2),f=s*s,p=r*f*.32,m=-c*f*(.18+.62*d)+(1-t)*.022;if(i.storm&&l>0){let n=l*i.size*t;p+=n*.055*Math.sin(o*(9+7*e.r)+e.r*40),m+=n*.105*Math.cos(o*(8+8*e.r)+e.r*70)}let g=i.beat?1+.018*u:1;e.el.style.opacity=(t*(1-h(s*(1.25+d*.6)))).toFixed(3),e.el.style.transform=`translate3d(${(p*a).toFixed(1)}px, ${(m*a).toFixed(1)}px, 0) rotate(${(Math.sign(r)*(1-d)*d*f*26).toFixed(1)}deg) scale(${((1-d*f*.3)*g).toFixed(3)}, ${((1+d*f*.9)*g).toFixed(3)})`}}}for(let t of i){let n=e>t.at;n!==t.over&&t.el.classList.toggle(`over`,t.over=n)}let d=r.filter(e=>e.a>0&&e.box).sort((e,t)=>t.a-e.a),f=e=>{let[t,n]=d.filter(t=>t.soft===e);return t?{...t.box,k:(t.a-(n?.a??0))*t.dark,reach:t.reach}:s};return[f(!1),f(!0)]}}},z=`http://www.w3.org/2000/svg`,B=(e,t={})=>{let n=document.createElementNS(z,e);for(let e in t)n.setAttribute(e,t[e]);return n},se=(e,t)=>{let n=e=>{let t=e*Math.PI*2;return[8+128*(.5-.5*Math.cos(t*.5))*.86+8.96*(1+Math.sin(t*1.5+.3)),35-15*Math.sin(3*t+.7)-8.5*Math.sin(5*t+2.1)-3.5*Math.sin(11*t+4)]},r=B(`svg`,{viewBox:`0 0 144 70`,"aria-hidden":`true`}),i=Array.from({length:261},(e,t)=>n(t/260).map(e=>e.toFixed(1)).join(` `)).join(`L`),a=B(`path`,{d:`M${i}`,class:`all`}),o=B(`path`,{d:`M${i}`,class:`done`,pathLength:1,"stroke-dasharray":`0 1`});r.append(a,o,...j.map(e=>{let[t,r]=n((M[e.id]+e.at*.4)/N);return B(`circle`,{cx:t,cy:r,r:1.7})}));let s=B(`circle`,{r:3.1,class:`here`});r.append(s);let c=document.createElement(`button`);c.type=`button`,c.setAttribute(`aria-expanded`,`false`),c.setAttribute(`aria-label`,`Show the places`),c.append(r);let l=document.createElement(`ol`),u=j.map(e=>{let t=document.createElement(`li`),n=document.createElement(`a`);return n.href=`#${e.id}`,n.textContent=e.name,t.append(n),l.append(t),n});e.append(l,c);let d=t=>{e.classList.toggle(`open`,t),c.setAttribute(`aria-expanded`,String(t))};c.addEventListener(`click`,()=>d(!e.classList.contains(`open`))),l.addEventListener(`click`,e=>{let n=e.target.closest(`a`);n&&(e.preventDefault(),d(!1),t(n.hash.slice(1)))}),addEventListener(`keydown`,e=>e.key===`Escape`&&d(!1)),addEventListener(`pointerdown`,t=>!e.contains(t.target)&&d(!1));let f=``;return{draw(t,r,i){e.classList.toggle(`on`,i),i||d(!1);let a=h(t/N);o.setAttribute(`stroke-dasharray`,`${a.toFixed(4)} 1`);let[c,l]=n(a);s.setAttribute(`cx`,c.toFixed(1)),s.setAttribute(`cy`,l.toFixed(1)),r!==f&&(f=r,u.forEach((e,t)=>j[t].id===r?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)))}}},ce=()=>{let e=j.slice(0,10).map(e=>e.id),t={};try{t=JSON.parse(sessionStorage.getItem(`your-line`))??{}}catch{}let n=0;return{add(r,i){if(e.includes(r)&&(t[r]=(t[r]??0)+Math.min(i,.25),(n+=i)>4)){n=0;try{sessionStorage.setItem(`your-line`,JSON.stringify(t))}catch{}}},line(){let n=e.map(e=>t[e]??0),r=[...n].sort((e,t)=>e-t)[5];return n.map(e=>.085*h(Math.log2((e+1.5)/(r+1.5)),-1.1,1.9))},longest(){let[e,n]=Object.entries(t).sort((e,t)=>t[1]-e[1])[0]??[];return n>3?j.find(t=>t.id===e)?.name:null}}},le=73.416,ue={gap:{n:[0,7,13,24],g:[.5,.16,.05,.02],air:.05},home:{n:[0,7,15,26],g:[.42,.2,.12,.03],air:.1},cliffs:{n:[-4,3,12,31],g:[.44,.22,.12,.045],air:.22},deepfield:{n:[-7,5,12,28],g:[.4,.14,.08,.05],air:.04},cluster:{n:[0,7,16,24],g:[.36,.24,.16,.06],air:.06},pulsar:{n:[-2,5,10,22],g:[.46,.1,.06,.02],air:.42},darkmatter:{n:[-3,4,14,21],g:[.5,.16,.1,.03],air:.08},worlds:{n:[-7,5,9,21],g:[.38,.22,.14,.06],air:.05},puppis:{n:[-5,7,11,26],g:[.42,.2,.12,.05],air:.12},before:{n:[0,7,13,24],g:[.34,.08,.02,0],air:.02},silence:{n:[0,7,12,16],g:[0,0,0,0],air:0},fire:{n:[-12,7,16,24],g:[.95,.4,.24,.1],air:.34},award:{n:[0,7,16,24],g:[.5,.26,.17,.07],air:.1},orbit:{n:[0,7,14,28],g:[.42,.24,.14,.06],air:.05},fall:{n:[-2,5,12,26],g:[.42,.18,.1,.03],air:.36},lamp:{n:[0,7,12,28],g:[.4,.2,.09,.045],air:.05}},de=(e,t)=>{if(t===`return`){let t=e-M.return;return t<1.28?`before`:t<1.52?`silence`:t<2.95?`fire`:`award`}if(t===`orbit`){let t=e-M.orbit;return t<1.75?`orbit`:t<3.15?`fall`:`lamp`}return t},et=[[.72,440],[1.02,493.88],[1.32,523.25]].map(([e,t])=>[M.return+e,t]),tt=()=>{let e=null,t=!1,n=null,r=0,i=0,a=``,o=()=>{e=new AudioContext;let t=e.createGain();t.gain.value=0;let r=e.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=6,t.connect(r).connect(e.destination);let i=e.createConvolver(),a=e.sampleRate*4,o=e.createBuffer(2,a,e.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e),n=0;for(let e=0;e<a;e++){let r=e/a;n+=(Math.random()*2-1-n)*(.5-.42*r),t[e]=n*(1-r)**2.6*Math.min(1,e/900)}}i.buffer=o;let s=e.createGain();s.gain.value=.55,i.connect(s).connect(t);let c=e.createGain();c.connect(t),c.connect(i);let l=[0,1,2,3].map(t=>{let n=e.createGain();n.gain.value=0;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=[320,520,900,2400][t];let i=[-4,5].map((n,i)=>{let a=e.createOscillator();return a.type=t<2&&i===0?`triangle`:`sine`,a.detune.value=n*(1+t*.4),a.connect(r),a.start(),a}),a=e.createOscillator();a.frequency.value=.05+.031*t;let o=e.createGain();o.gain.value=0,a.connect(o).connect(n.gain),a.start();let s=e.createStereoPanner();return s.pan.value=[0,-.25,.3,-.4][t],r.connect(n).connect(s).connect(c),{g:n,oscs:i,depth:o}}),u=e.createBufferSource(),d=e.createBuffer(1,e.sampleRate*5,e.sampleRate),f=d.getChannelData(0);for(let e=0;e<f.length;e++)f[e]=Math.random()*2-1;u.buffer=d,u.loop=!0;let p=e.createBiquadFilter();p.type=`bandpass`,p.frequency.value=260,p.Q.value=.6;let m=e.createGain();m.gain.value=0,u.connect(p).connect(m).connect(c),u.start(),n={out:t,mixer:c,voices:l,air:m,band:p}},s=(t,r=.16,i=3.2)=>{let a=e.currentTime;for(let[o,s]of[[1,1],[2.003,.28],[3.01,.1]]){let c=e.createOscillator(),l=e.createGain();c.frequency.value=t*o,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(r*s,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+i/o),c.connect(l).connect(n.mixer),c.start(a),c.stop(a+i)}},c=t=>{let r=e.currentTime,i=e.createOscillator(),a=e.createGain();i.frequency.setValueAtTime(92,r),i.frequency.exponentialRampToValueAtTime(41,r+.16),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(t,r+.008),a.gain.exponentialRampToValueAtTime(1e-4,r+.5),i.connect(a).connect(n.mixer),i.start(r),i.stop(r+.55)};return{get on(){return t},async toggle(){return(t=!t)&&!e&&o(),t&&await e.resume(),a=``,n?.out.gain.cancelScheduledValues(e.currentTime),n?.out.gain.setTargetAtTime(t?.7:0,e.currentTime,t?.9:.18),t||setTimeout(()=>!t&&e.suspend(),1200),t},hush(n){e&&t&&(n?e.suspend():e.resume())},follow(o,l,{speed:u,beat:d,calm:f}){if(!t||!n)return;let p=de(o,l),m=ue[p],g=e.currentTime;if(p!==a){let e=p===`silence`?.09:p===`fire`?.5:1.4;n.voices.forEach((t,n)=>{t.oscs.forEach(t=>t.frequency.setTargetAtTime(+(e=>le*2**(e/12))(m.n[n]),g,a?e*.6:.01)),t.g.gain.setTargetAtTime(m.g[n]*.42,g,e),t.depth.gain.setTargetAtTime(m.g[n]*.13,g,e)}),p===`fire`&&a===`silence`&&s(293.66,.2,5),a=p}let _=h(u/5);if(n.air.gain.setTargetAtTime(m.air*.16*(1-f*.75)+_*(p===`silence`?0:.09),g,.25),n.band.frequency.setTargetAtTime(240+900*_+160*m.air,g,.3),l===`pulsar`&&f>.05&&d>.6&&i<=.6&&c(.5*f),i=d,o>r&&o-r<1)for(let[e,t]of et)r<e&&o>=e&&s(t);r=o}}},n=`
uniform vec3 uB3[14]; uniform vec4 uTorso; uniform vec3 uHand3[3]; uniform vec2 uHead; uniform float uYaw, uOpen, uFront;
bool whole = false;     // shadows need the true head; a ray that is still far away does not
#define hipL uB3[0]
#define kneeL uB3[1]
#define ankL uB3[2]
#define hipR uB3[3]
#define kneeR uB3[4]
#define ankR uB3[5]
#define shL uB3[6]
#define elL uB3[7]
#define wrL uB3[8]
#define shR uB3[9]
#define elR uB3[10]
#define wrR uB3[11]
#define toeL uB3[12]
#define toeR uB3[13]
float ell(vec3 p, vec3 r){ float a = length(p/r), b = length(p/(r*r)); return a*(a - 1.)/max(b, 1e-4); }
float cone(vec3 p, vec3 a, vec3 b, float r1, float r2){
  vec3 ba = b - a; float l2 = dot(ba,ba), rr = r1 - r2, a2 = l2 - rr*rr, il = 1./l2;
  vec3 pa = p - a; float y = dot(pa,ba), z = y - l2; vec3 d = pa*l2 - ba*y;
  float x2 = dot(d,d), y2 = y*y*l2, z2 = z*z*l2, k = sign(rr)*rr*rr*x2;
  if(sign(z)*a2*z2 > k) return sqrt(x2 + z2)*il - r2;
  if(sign(y)*a2*y2 < k) return sqrt(x2 + y2)*il - r1;
  return (sqrt(x2*a2*il) + y*rr)*il - r1;
}
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.)/k; return min(a,b) - h*h*k*.25; }
vec2 rival;             // the next nearest thing: where two materials meet, a pixel shows some of both
vec2 pick(vec2 a, float d, float m){ if(d < a.x){ rival = a; return vec2(d, m); } if(d < rival.x) rival = vec2(d, m); return a; }
vec3 torso(vec3 p){                       // uTorso: hip height, lean forward (cos, sin), breath
  vec3 q = p - vec3(0., 0., uTorso.x); return vec3(q.x, uTorso.y*q.y - uTorso.z*q.z, uTorso.z*q.y + uTorso.y*q.z + .90);
}
float jacket(vec3 p){                     // tailored: its outline changes with height
  float z = p.z;
  vec2 r = mix(vec2(.188, .122), vec2(.176, .113), smoothstep(.76, .99, z));
  r = mix(r, vec2(.150, .096), smoothstep(.89, 1.14, z));
  r = mix(r, vec2(.188, .120) + .004*uTorso.w, smoothstep(1.07, 1.41, z));       // the steps overlap, so that no crease shows
  r = mix(r, vec2(.052, .050), smoothstep(1.335, 1.525, z));
  vec2 c = vec2(-.013*(1. - smoothstep(.95, 1.35, z)), -.012*smoothstep(1.04, 1.42, z) + .012*smoothstep(1.36, 1.52, z));
  vec2 q = abs((p.xy - c)/r);
  float l = pow(pow(q.x, 2.4) + pow(q.y, 2.4), .41667);
  return max(max((l - 1.)*min(r.x, r.y)*.72, .795 + .012*q.x*q.x - z), z - 1.525);
}
vec3 headSpace(vec3 t){
  vec3 c = t - vec3(0., .012, 1.604); c.xz = mat2(.9988, -.05, .05, .9988)*c.xz;
  return vec3(c.x, uHead.x*c.y + uHead.y*c.z, -uHead.y*c.y + uHead.x*c.z);
}
float shoe(vec3 p, vec3 a, vec3 d){
  vec3 q = p - a - d*.052 + vec3(0., 0., .052); vec3 s = normalize(cross(d, vec3(0., 0., 1.))), n = cross(s, d);
  q = vec3(dot(q, s), dot(q, d), dot(q, n)); return max(ell(q, vec3(.041, .130, .046)), -q.z - .012);
}
vec2 map(vec3 p){
  vec2 r = vec2(9., 0.); rival = r;
  float legTop = max(uTorso.x, max(kneeL.z, kneeR.z)) + .10;
  if(p.z < legTop + .12){
  float t = min(cone(p, hipL, kneeL, .086, .066), cone(p, kneeL, ankL, .066, .053));
  float t2 = min(cone(p, hipR, kneeR, .086, .066), cone(p, kneeR, ankR, .066, .053));
  t = smin(t, t2, .02) + .0018*sin(p.z*52. + p.x*34.)*smoothstep(.62, .08, p.z);
  r = pick(r, t, 1.);
  if(p.z < .42) r = pick(r, min(shoe(p, ankL, toeL), shoe(p, ankR, toeR)), 2.);
  } else r.x = p.z - legTop;
  if(p.z < uTorso.x - .42) return pick(r, uTorso.x - .25 - p.z, 3.);
  vec3 q = torso(p);
  float j = jacket(q);
  j = smin(j, cone(q, vec3(-.040, .004, 1.470), vec3(-.166, 0., 1.420), .046, .051), .055);
  j = smin(j, cone(q, vec3(.040, .004, 1.470), vec3(.166, 0., 1.414), .046, .051), .055);
  j = smin(j, ell(q - vec3(0., .000, 1.506), vec3(.071, .068, .030)), .018);
  float a = max(smin(cone(p, shL, elL, .055, .048), cone(p, elL, wrL, .048, .040), .030), dot(p - wrL, uHand3[0]) - .004);
  a = min(a, smin(cone(p, shR, elR, .055, .048), cone(p, elR, wrR, .048, .041), .030));
  a += .0020*sin(dot(p, vec3(40., 0., 66.)) + 3.*sin(p.z*19.));
  j = smin(j, a, .034);
  r = pick(r, j, 3.);
  vec3 gH = uHand3[0], gX = uHand3[1], gY = uHand3[2];
  vec3 w = p - wrL - gH*.004; float ax = dot(w, gH);
  r = pick(r, max(length(w - gH*ax) - .0350, abs(ax) - .0145), 7.);
  float s = cone(q, vec3(0., -.006, 1.47), vec3(0., .012, 1.63), .057, .053);
  vec3 l = p - wrL - gH*.066;
  if(dot(l,l) < .045){
    vec3 h = vec3(dot(l,gX), dot(l,gY), dot(l,gH));
    float hd = ell(h, vec3(mix(.034, .040, uOpen), .017, .054));
    for(int i = 0; i < 4; i++){
      float k = float(i) - 1.5, len = (i == 0 ? .080 : i == 1 ? .084 : i == 2 ? .072 : .052)*mix(.62, 1., uOpen);
      vec3 b = vec3(-k*.0185*mix(.8, 1., uOpen), 0., .034), e = b + vec3(-k*.0030*uOpen, mix(-.018, (float(i) - .6)*.010, uOpen), len);
      hd = smin(hd, cone(h, b, e, .0098, .0072), .008);
    }
    hd = smin(hd, cone(h, vec3(.026, 0., -.018), vec3(mix(.034, .058, uOpen), .004, .040), .0125, .0085), .012);
    s = min(s, hd);
  }
  vec3 dR = normalize(wrR - elR); s = min(s, ell(p - wrR - dR*.052, vec3(.026, .030, .058)));
  r = pick(r, s, 4.);
  vec3 c = headSpace(q); float far = length(c - vec3(0., .01, .09)) - .165;
  if(far > .06 && !whole) return pick(r, max(far, .88*ell(c - vec3(0., .012, .105), vec3(.084, .104, .132))), 5.);
  s = ell(c - vec3(0., .010, .080), vec3(.0725, .092, .098));
  s = smin(s, ell(c - vec3(0., .048, .012), vec3(.053, .056, .050)), .03);
  s = smin(s, ell(c - vec3(0., .106, .058), vec3(.013, .021, .026)), .018);        // nose
  s = smin(s, ell(c - vec3(0., .088, .098), vec3(.052, .020, .014)), .016);         // brow
  r = pick(r, s, 4.);
  r = pick(r, min(ell(c - vec3(-.0770, .008, .068), vec3(.0100, .021, .031)), ell(c - vec3(.0770, .008, .068), vec3(.0100, .021, .031))), 6.);
  float k = ell(c - vec3(0., -.010, .098), vec3(.0780, .093, .084));
  k = max(k, .012 + .25*c.y - c.z + .55*smoothstep(.045, .085, c.y));
  float top = ell(c - vec3(-.004, .004, .152), vec3(.0800, .093, .054));
  top = smin(top, ell(c - vec3(-.024, .034, .176), vec3(.0580, .068, .040)), .050);
  top += .0034*(vn(vec2(c.x*48. + c.z*42., c.y*18.)) - .5) + .0011*sin(c.x*230. + 70.*c.z + 9.*c.y);
  return pick(r, smin(k, top, .030), 5.);
}
/* q: across and up, in metres, from the ground under their feet. e: the size of a pixel, in metres. */
struct Hit { float a, m, m2, k, e; vec3 n, body; };
Hit find(vec2 q, float e){
  float c = cos(uYaw), s = sin(uYaw); mat2 M = mat2(c, -s, s, c);
  vec3 p = vec3(q.x, -.56, q.y), near = p; vec2 r; float best = 9., tag = 0.; vec2 other = vec2(9., 0.); Hit h; h.a = 0.; h.e = e;
  // One ray. If it only just misses, the closest pass tells us how much of the pixel is covered.
  for(int i = 0; i < 46; i++){
    r = map(vec3(M*p.xy, p.z)); if(r.x < best){ best = r.x; near = p; tag = r.y; other = rival; }
    if(r.x < e*.22){ h.a = 1.; break; } p.y += max(r.x*.94, e*.25); if(p.y > .62) break;
  }
  if(h.a < 1.) h.a = clamp(1.05 - best/e, 0., 1.); if(h.a <= 0.) return h;
  vec3 b = vec3(M*near.xy, near.z); vec2 E = vec2(max(.0024, e*.35), -1.)*vec2(1., max(.0024, e*.35));
  vec3 n = normalize(E.xyy*map(b + E.xyy).x + E.yyx*map(b + E.yyx).x + E.yxy*map(b + E.yxy).x + E.xxx*map(b + E.xxx).x);
  h.n = vec3(n.xy*M, n.z); h.body = b; h.m = tag; h.m2 = other.y; h.k = other.y > .5 && other.y != tag ? .5*smoothstep(e*1.1, 0., other.x - best) : 0.; return h;
}
vec3 dye(float m){ return m < 1.5 ? vec3(.030, .027, .036) : m < 2.5 ? vec3(.020, .015, .013) : m < 3.5 ? vec3(.058, .015, .028) : m < 4.5 ? vec3(.34, .185, .12)
    : m < 5.5 ? vec3(.010, .008, .008) : m < 6.5 ? vec3(.34, .17, .11) : vec3(.55, .52, .50); }
vec3 cloth(Hit h){
  float m = h.m; vec3 q = torso(h.body), al = dye(m);
  if(uFront > .5 && h.body.y > -.01){
    if(m > 2.5 && m < 3.5){                // shirt between the lapels, then the closed jacket
      float open = .072*smoothstep(1.12, 1.47, q.z), x = abs(q.x + .004);
      vec3 shirt = vec3(.090, .017, .036)*(1. - .45*smoothstep(.005, .001, x)*smoothstep(1.50, 1.48, q.z));
      al *= 1. - .55*smoothstep(.007, .001, abs(x - open - .034*smoothstep(1.12, 1.34, q.z)*smoothstep(1.47, 1.40, q.z)))*step(1.12, q.z)*smoothstep(1.50, 1.46, q.z);
      al = mix(al, shirt, smoothstep(-.6, .6, (open - x)/h.e));
      al *= 1. - .35*smoothstep(.0035, .0010, abs(q.z - 1.486 + .35*x))*step(x, .070);                       // where the collar folds
      if(q.z < 1.12) al *= 1. - .5*smoothstep(.004, .001, x);
    }
    if(m > 3.5 && m < 4.5 && q.z > 1.55){
      vec3 c = headSpace(q); float x = abs(c.x);
      // A short beard: along the jaw, up to the ears, and over the lip. Its edge is never a line.
      float line = .0125 + .62*max(x - .017, 0.) - 3.2*max(x - .040, 0.)*max(x - .040, 0.), lip = length(vec2(x/.0190, (c.z - .0120 - 15.*x*x)/.0046));
      float beard = smoothstep(.007, -.007, c.z - line)*smoothstep(-.01, .02, c.y)*smoothstep(-.060, -.036, c.z);
      beard = max(beard, smoothstep(.0065, .0025, abs(c.z - .0265 + .28*x))*smoothstep(.031, .020, x)*.85);     // moustache
      beard = max(beard, smoothstep(.050, .064, x)*smoothstep(.082, .052, c.z));
      al = mix(al, vec3(.020, .013, .011), .84*beard*smoothstep(.75, 1.25, lip));
      al = mix(al, vec3(.115, .046, .036), smoothstep(1.15, .7, lip));
      al = mix(al, vec3(.012, .009, .009), smoothstep(.0052, .003, abs(c.z - .1035 + .12*max(x - .034, 0.)))*smoothstep(.012, .016, x)*smoothstep(.054, .048, x));
      vec2 eye = vec2(x - .0325, c.z - .0835 + 7.*(x - .0325)*(x - .0325));
      al = mix(al, vec3(.36, .33, .30), smoothstep(1.15, .75, length(eye/vec2(.0135, .0058))));
      al = mix(al, vec3(.008, .006, .006), smoothstep(1.2, .8, length(eye - vec2(0., .0006))/.0062));
      al = mix(al, vec3(.030, .018, .015), smoothstep(.0022, .0008, abs(eye.y - .0054))*smoothstep(.0150, .0120, abs(eye.x)));    // upper lid
    }
  }
  if(m > 2.5 && m < 3.5 && uFront < .5) al *= 1. - .6*smoothstep(.006, .0, abs(q.x + .013))*step(q.z, .99);
  return mix(al, dye(h.m2), h.k);
}
float sheen(Hit h){ float m = h.m; return m < 1.5 ? .20 : m < 2.5 ? .10 : m < 3.5 ? .34 : m < 4.5 ? .85 : m < 5.5 ? .13*(.35 + 1.3*vn(vec2(h.body.x*330., h.body.z*40.))) : m < 6.5 ? 1. : .5; }
`,nt=(e,t,n,r,i)=>{let a=d.sub(t,e),o=Math.min(d.len(a),n+r-.002),s=d.norm(a),c=(n*n-r*r+o*o)/(2*o),l=Math.sqrt(Math.max(n*n-c*c,0));return d.add(d.add(e,d.mul(s,c)),d.mul(d.norm(d.sub(i,d.mul(s,d.dot(i,s)))),l))},H=(e,t,n)=>d.add(e,d.mul(d.norm(d.sub(t,e)),Math.min(n,d.len(d.sub(t,e))))),U=(e,t,n)=>X(Math.min(1,Math.max(0,(n-e)/(t-e)))),W=({hip:e=.9,lean:t=0,breath:n=0,legs:r,arms:i,head:a=0,hand:o,open:s=0,shrug:c=0})=>{let l=Math.cos(t),u=Math.sin(t),f=([t,n,r])=>[t,l*n+u*(r-.9),e-u*n+l*(r-.9)],p=f([-.178,0,1.402+.004*n+c]),m=f([.178,0,1.396+.004*n]),[h,g,_,v,y,b]=r,x=[-.082,0,e],S=[.07,0,e],C=H(p,i.wL,.55),w=H(m,i.wR,.55),T=nt(p,C,.29,.262,i.pL??[-.3,-1,0]),E=nt(m,w,.29,.262,i.pR??[.3,-1,0]),D=d.norm(o?.along??d.sub(C,T)),O=o?.across??[.22,1,0],k=d.norm(d.sub(O,d.mul(D,d.dot(O,D)))),A=d.cross(D,k);return{uB3:new Float32Array([x,h,g,S,v,y,p,T,C,m,E,w,d.norm(_),d.norm(b)].flat()),uTorso:[e,l,u,n],uHand3:new Float32Array([...D,...k,...A]),uHead:[Math.cos(a),Math.sin(a)],uOpen:s}},G=(e,t,n=[0,1,0])=>{let r=H(e,t,.834);return[nt(e,r,.42,.416,n),r]},K=({time:e=0,lift:t=0,head:n=0,wave:r=0})=>{let i=Math.sin(e*1.5)*.5+.5,a=Math.sin(t*Math.PI),o=d.add(d.mix([-.228,.055,.89],[-.178,.27,1.878],t),d.mul([.012,.2,-.03],a)),s=d.add(d.norm(d.mix([.03,.22,-1],[.16,.52,.86],U(.12,.85,t))),[0,.9*a,0]),c=d.mix([.22,1,0],[1,-.12,0],U(.1,.8,t)),l=d.mix([-.3,-1,0],[-.62,.2,-.8],U(0,.55,t));if(r){let t=Math.sin(e*4.4)*r;o=d.mix([-.228,.055,.89],[-.36+.035*t,.17,1.52],r),s=d.norm(d.mix([.03,.22,-1],[-.1+.22*t,.12,1],U(.2,.9,r))),c=d.mix([.22,1,0],[1,0,0],U(.1,.8,r)),l=d.mix([-.3,-1,0],[-.7,.1,-.7],r)}return W({breath:i,head:n,shrug:.03*t+.012*r,open:U(.2,.9,Math.max(t,r)),legs:[[-.09,.01,.5],[-.094,-.008,.085],[-.06,1,0],[.098,.055,.5],[.128,.024,.085],[.28,.96,0]],arms:{wL:o,pL:l,wR:[.174,.03,.912],pR:[.8,-.8,0]},hand:{along:s,across:c}})},rt=({phase:e=0,head:t=.05})=>{let n=e=>{let t=(e%1+1)%1;if(t<.6){let e=t/.6;return{y:y(.33,-.33,e),z:.085+.075*U(.72,1,e),pitch:y(.25,-.75,U(.6,1,e)*.9+.1*e)}}let n=(t-.6)/.4;return{y:y(-.33,.33,X(n)),z:.16+.075*Math.sin(Math.PI*n)-.075*n,pitch:y(-.6,.28,n)}},r=n(e),i=n(e+.5),a=.872+.018*Math.cos(e*Math.PI*4+.6),[o,s]=G([-.082,0,a],[-.075,r.y,r.z]),[c,l]=G([.07,0,a],[.075,i.y,i.z]),u=Math.sin((e+.02)*Math.PI*2);return W({hip:a,lean:.055,head:t,legs:[o,s,[0,Math.cos(r.pitch),Math.sin(r.pitch)],c,l,[0,Math.cos(i.pitch),Math.sin(i.pitch)]],arms:{wL:[-.225,.05-.23*u,a+.035+.03*u*u],wR:[.225,.05+.23*u,a+.035+.03*u*u]}})},q=({time:e=0,head:t=.25})=>{let n=Math.sin(e*1.2)*.5+.5,[r,i]=G([-.082,0,.115],[-.09,.47,.085],[0,.2,1]),[a,o]=G([.07,0,.115],[.1,.52,.085],[0,.2,1]);return W({hip:.115,breath:n,lean:.2+.012*n,head:t,legs:[r,i,[-.05,1,0],a,o,[.08,1,0]],arms:{wL:[0,.47,.36],pL:[-1,-.2,-.3],wR:[-.02,.5,.33],pR:[1,-.2,-.3]}})},it=({time:e=0,k:t=1,head:n=.1})=>{let r=Math.sin(e*.7),i=Math.cos(e*.55),a=(e,n,r)=>G([e<0?-.082:.07,0,.9],[e*(.09+.05*t),n*t,.085+r*t]),[o,s]=a(-1,-.1+.05*r,.09),[c,l]=a(1,.2+.05*i,.16);return W({lean:.1*t,head:n,legs:[o,s,[-.1,.7,-.7*t],c,l,[.15,.75,-.6*t]],arms:{wL:d.mix([-.228,.055,.89],[-.56+.02*i,.1,1.19+.05*r],t),pL:[-.3,-1,-.3],wR:d.mix([.2,.05,.9],[.55-.02*r,.14,1.12+.05*i],t),pR:[.3,-1,-.3]}})},at=({time:e=0,k:t=1})=>{let n=t*(.012*Math.sin(e*13)+.01*Math.sin(e*21)),r=y(.9,.82,t),[i,a]=G([-.082,0,r],[-.13,.26*t,.085]),[o,s]=G([.07,0,r],[.15,-.34*t,.1]);return W({hip:r,lean:.32*t+n,head:-.1*t,legs:[i,a,[-.1,1,0],o,s,[.2,1,-.15*t]],arms:{wL:d.mix([-.228,.055,.89],[-.05+n,.72,1.56+n],t),pL:[-.8,0,-.6],wR:d.mix([.2,.05,.9],[.27,-.12,.86+n],t)}})},ot=(e,t,n)=>n<=0?e:n>=1?t:Object.fromEntries(Object.keys(e).map(r=>[r,((e,t)=>typeof e==`number`?y(e,t,n):e.map((e,r)=>y(e,t[r],n)))(e[r],t[r])])),st=`${m}in vec2 p; uniform vec4 uQuad; uniform vec2 uR;
void main(){ vec2 s = uQuad.xy + p*uQuad.zw; gl_Position = vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.); }`,ct=`${g}
uniform vec2 uFeet; uniform float uSize, uFade, uTilt, uSS; uniform vec3 uKeyDir, uKey, uRimDir, uRim, uAmb; uniform vec4 uLamp;
${n}
vec4 figure(vec2 u){
  vec2 d = u - uFeet; float c = cos(uTilt), s = sin(uTilt); d = mat2(c, s, -s, c)*d;
  Hit h = find(d/uSize, 1./(uR.y*uSS*uSize)); if(h.a <= 0.) return vec4(0.);
  vec3 n = h.n; n.xz = mat2(c, -s, s, c)*n.xz; vec3 al = cloth(h);
  float key = smoothstep(-.25, .95, dot(n, normalize(uKeyDir))); key *= key;
  float rim = pow(clamp(1. + n.y, 0., 1.), 2.6)*clamp(.45 + .75*dot(normalize(n.xz + 1e-4), normalize(uRimDir.xz + 1e-4)), 0., 1.);
  vec3 col = al*(uAmb*(.6 + .4*n.z) + uKey*key) + uRim*mix(vec3(1.), al*8., .35)*rim*sheen(h);
  if(uLamp.w > 0.){
    // A real lamp, close by: it has a place, it fades with distance, and things stand in its way.
    vec3 at = vec3(d.x/uSize, -.05, d.y/uSize), L = uLamp.xyz - at; float far = length(L); L /= far;
    float cy = cos(uYaw), sy = sin(uYaw); mat2 M = mat2(cy, -sy, sy, cy);
    vec3 Lb = vec3(M*L.xy, L.z), nb = vec3(M*n.xy, n.z); float sh = 1., go = .035; whole = true;
    for(int i = 0; i < 14; i++){ float e = map(h.body + nb*.030 + Lb*go).x; sh = min(sh, 4.2*e/go + .10); go += clamp(e*.8, .022, .085); }
    float near = clamp(map(h.body + nb*.05).x/.05, 0., 1.), room = clamp(map(h.body + nb*.13).x/.13, 0., 1.), occ = (.30 + .70*near)*(.40 + .60*room);
    float face = max(dot(n, L), 0.), wrap = max(dot(n, L)*.6 + .4, 0.), back = pow(clamp(1. + n.y, 0., 1.), 3.);
    whole = false; float fall = pow(2./max(far, .7), 2.4); sh = clamp(sh, 0., 1.);
    vec3 warm = uKey*uLamp.w*fall;
    col = al*(uAmb*occ*(.55 + .45*n.z) + warm*(face*sh*1.25 + wrap*wrap*occ*.10 + max(-n.y, 0.)*occ*.085))
      + warm*al*vec3(1.2, .9, .8)*back*sh*sheen(h)*1.1*smoothstep(-.2, .5, dot(n, L));
  }
  return vec4(col, 1.)*h.a;
}
void main(){
  vec2 u = SCREEN; float px = 1./uR.y; vec4 f = vec4(0.); int N = int(uSS);
  for(int i = 0; i < N; i++) for(int j = 0; j < N; j++) f += figure(u + (vec2(i, j) + .5 - .5*uSS)*px/uSS);
  o = f/(uSS*uSS)*uFade;
}`,lt=e=>{let t=e.program(ct,st,`walker`),n=e.instances([],1);return{ready:t.ready,draw(e,{feet:r,size:i,pose:a,yaw:o=0,front:s=0,tilt:c=0,fade:l=1,key:u=[0,0,0],keyDir:d=[0,-1,1],rim:f=[0,0,0],rimDir:p=[0,1,1],amb:m=[0,0,0],lamp:h=[0,0,0,0]}){l<=.002||(t.use({...e.common,...a,uFeet:r,uSize:i,uYaw:o,uFront:s,uTilt:c,uFade:l,uSS:e.fine||i*e.R[1]<60?2:1,uKeyDir:d,uKey:u,uRimDir:p,uRim:f,uAmb:m,uLamp:h,uQuad:[r[0],r[1]+i*.95,i*.86,i*1.12]}),n.draw())}}},J={x:1731,y:1127,at:.03},Y={x:-.05625,y:4855.4/1920,r:2.33625},ut={x:604/1920,y:.284375},dt=e=>{let t=i(V(e,15.8,23.4))*(1-i(V(e,24.6,27.4))),n=o(.4,.285,t),r=y(y(.205,.15,t),.262,i(V(e,24.6,27.4))),a=Math.cos(r),s=Math.sin(r),c=.12-Y.r/n,l=y(Y.x-n*c*s,ut.x-n*.128*s,t),u=y(Y.y+n*c*a,ut.y+n*.128*a,t),d=(Y.x-l)/n,f=(Y.y-u)/n;return{centre:[l,u],scale:n,angle:r,ring:{x:d*a+f*s,y:d*s-f*a,r:Y.r/n}}},en=-.212,tn=l([1.2,.16],[3,.088],[4.3,.042],[5.6,.022],[7,0],[7.9,-.047],[8.6,-.36],[9.2,-.88],[9.6,-1.15]),nn=l([1.2,.27],[4.3,.259],[7,.247],[9.5,.012]),rn=l([13.9,1.2],[14.4,.98],[14.9,.72],[15.4,.3],[15.9,.04],[16.3,0]),an=l([13.9,0],[14.4,.3],[14.9,.438],[15.4,.54],[16,.689],[16.6,.857],[17.2,1]),on=l([9.3,1],[11.9,.4],[14.4,.4],[16,.95],[16.8,1]),sn=l([17.4,-.03],[18,.016],[18.5,.05],[19.4,.22],[20.7,.56]),cn=l([21.9,.5],[23,.15],[24.1,0]),ln=(e,t=1)=>{let n=dt(e),r=i(V(e,1.45,4.25)),s=i(V(e,7.85,9.7)),c=y(.19*r,.165,X(V(e,7.9,9.4))),l=tn(e),u=nn(e);e>7.9&&e<=9.6&&(l*=y(1,t,V(e,7.9,9.4))),e>9.6&&(l=y(-1.15,1.3,a(V(e,9.6,12.5)))*t),e>11.85&&(c=.165*(1-X(V(e,11.85,12.75)))),e>13.9&&(c=o(.02,n.ring.r,an(e))*X(V(e,13.9,14.3)),l=rn(e)*t+n.ring.x*X(V(e,13.9,16.3)),u=y(.012,n.ring.y+(n.ring.r-c),i(V(e,14.2,15.7))));let d=y(1104,975,a(V(e,0,17.4))),f=(e=>.247-.092*e)(s),p=Math.hypot(l-J.at,u-f),m=a(V(e,.5,9.5));return{x:l,y:u,head:y(-.34,.26,i(V(e,2.5,4.9))),lift:i(V(e,5.4,7)),u:{uExpo:X(V(e,-.2,3.4)),uE:c,uForm:r,uLight:r*(.26+.74*Math.exp(-((p/.062)**2))),uWarm:X(V(e,14.9,16.8)),uSkyO:[J.x-f*d,J.y-J.at*d],uSkyS:d,uSkyL:on(e),uGround:y(-.199,en,m)-.86*s,uFigS:y(.146,.162,m),uReveal:e<9.7?-3*t:e>12.4?3*t:l,uSub:X(V(e,11.9,12.9)),uName:1-X(V(e,15.5,16.3)),uEarth:X(V(e,16.6,17.35)),uEC:n.centre,uES:n.scale,uEA:n.angle,uOn:sn(e),uOff:cn(e),uHome:X(V(e,17.55,18.35))*(1-X(V(e,24.8,26.4))),uGlow:y(1,.13,X(V(e,22.1,24.4)))+.62*X(V(e,24.6,26.6))}}},r=`
uniform vec2 uSkyO; uniform float uSkyS, uSkyL, uExpo; uniform sampler2D tSky;
const vec2 SZ = vec2(2382., 2078.);
/* The photograph ends somewhere, and a wide window looks past its edge. What follows there is another
   part of it, never its reflection. k is 0 along the joins, which look like the dark between galaxies. */
vec2 within(vec2 p, out float k){
  float n = floor(p.y/SZ.y); p += n*vec2(911., -SZ.y);
  float m = floor(p.x/SZ.x); p = vec2(p.x - m*SZ.x, mod(p.y + m*677., SZ.y));
  vec2 e = min(p, SZ - p); k = smoothstep(2., 20., min(e.x, e.y)); return p/SZ;
}
/* ---- the sky: Hubble's deep field, bright things first ---- */
vec3 sky(vec2 b, vec2 f){
  float th = mix(1., -.24, uExpo), k;      // each galaxy opens from its core outwards
  vec2 A = within(uSkyO + b.yx*uSkyS, k); vec3 a = texture(tSky, A).rgb*k;
  a *= smoothstep(th, th + .24, max(a.r, max(a.g, a.b)));
  vec3 c = lin(a); float l = lum(c);
  c = mix(vec3(l), c, mix(.45, .95, smoothstep(.01, .3, l)));
  c *= .85 + 3.6*smoothstep(.40, 1., l);
  vec2 F = within(vec2(1191., 760.) + vec2(-f.x, f.y)*uSkyS*1.14, k);     // further off: only the small ones
  vec3 g = texture(tSky, F).rgb*k; float gl = lum(g);
  g = lin(g*max(gl - lum(textureLod(tSky, F, 5.).rgb)*2.2 - .03, 0.)/max(gl, .001));
  c += mix(vec3(lum(g)), g, .8)*.30*smoothstep(.45, 1., uExpo);
  return c*uSkyL;
}

`,un=`
uniform float uGround; float ground;
/* ---- the ground: the top of a very small world ---- */
float swell(float x){ return ground - (2.4 - sqrt(5.76 - x*x)) + .0185*exp(-pow((x + .062)/.030, 2.)) + .0065*exp(-pow((x - .235)/.020, 2.)); }
float crest(float x){ return swell(x) + ((fbm(vec2(x*20., 3.)) - .5)*.0062 + (vn(vec2(x*140., 8.)) - .5)*.0016)*smoothstep(.012, .09, abs(x)); }
// Noise that also knows its own slope: x is the value, yz the slope.
vec3 vnd(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f), d = 6.*f*(1. - f);
  float a = h21(i), b = h21(i + vec2(1,0)) - a, c = h21(i + vec2(0,1)) - a, e = h21(i + vec2(1,1)) - a - b - c;
  return vec3(a + b*u.x + c*u.y + e*u.x*u.y, d*vec2(b + e*u.y, c + e*u.x)); }
// Height and slope of the soil. Slopes finer than ee are softened, as if seen from a step away.
vec3 relief(vec2 p, float fp, float ee){
  vec3 h = vec3(0.); float a = .030, f = 9.; const mat2 T = mat2(.8,.6,-.6,.8); mat2 M = mat2(1.);
  for(int i = 0; i < 7; i++){
    float k = a*smoothstep(1.1, .25, f*fp); if(k <= 0.) break;
    vec3 n = vnd(p*f); float g = ee*f*1.35; h += k*vec3(n.x, (n.yz*M)*f/sqrt(1. + g*g));
    p = T*p + 3.7; M = T*M; a *= .60; f *= 2.05;
  }
  return h;
}

`,dn=`${g}
uniform vec2 uGap, uSkyC; uniform vec4 uBox;
uniform float uE, uForm, uLight, uWarm, uFigS, uReveal, uSub, uName, uEarth;
uniform float uSS, uPart, uFade; uniform sampler2D tName;   // uPart 1: only the sky. 2: only what stands in front of it.
uniform vec3 GOLD;
const vec3 INK = vec3(1.62, 1.53, 1.41);
${r}
${un}

uniform vec2 uEC; uniform float uES, uEA, uOn, uOff, uHome, uGlow; uniform sampler2D tEarth, tMask;
const vec2 LAMP = vec2(${ut.x.toFixed(5)}, ${ut.y.toFixed(5)});
const vec3 LIMB = vec3(${Y.x.toFixed(5)}, ${Y.y.toFixed(5)}, ${Y.r.toFixed(5)});
/* ---- Earth ---- */
vec3 earth(vec2 u){
  float ca = cos(uEA), sa = sin(uEA);
  vec2 P = uEC + uES*(u.x*vec2(ca, sa) - u.y*vec2(-sa, ca));
  vec2 k = vec2(P.x, P.y*4./3.);
  vec3 a = lin(texture(tEarth, k).rgb), low = lin(textureLod(tEarth, k, 4.5).rgb);
  // reflections of the station's window, top centre of the photograph
  float win = smoothstep(.355, .375, P.x)*smoothstep(.62, .60, P.x)*smoothstep(.122, .108, P.y);
  a *= 1. - win; low *= 1. - win;
  float m = texture(tMask, k).r, up = length(P - LIMB.xy) - LIMB.z;
  // the lamps: each neighbourhood has its own small delay
  float D = length((P - LAMP)*vec2(1., 1.25));
  float wide = .09*vn(P*30.) + .055*vn(P*95. + 5.), late = wide + .045*vn(P*260. + 9.) + .030*vn(P*620.);
  float on = smoothstep(0., .070, uOn - .03 - D - late*smoothstep(0., .05, D));
  float off = smoothstep(0., .14, uOff - .01 - D - (wide - .06)*smoothstep(0., .22, uOff));       // they go out more softly: we are close by then
  // Bengaluru: the first to come on and the last to go
  float home = exp(-dot((P - LAMP)*vec2(1., 1.9), (P - LAMP)*vec2(1., 1.9))/.000085)*uHome*(1. + .06*sin(uT*2.2) + .03*sin(uT*5.1));
  float lit = max(on*off, home), l = lum(a);
  vec3 lamp = max(a - low*.25, 0.)*(.80 + 2.6*smoothstep(.35, .95, l)*mix(.35, 1., on*off))*1.15 + low*.28*smoothstep(0., .8, on*off) + mix(a, lin(textureLod(tEarth, k, 2.6).rgb), .55)*home*(1. - on*off)*1.35;
  lamp = mix(vec3(lum(lamp)), lamp, 1.15)*vec3(1.08, 1., .88);
  vec3 land = lamp*lit + a*.018*uGlow;
  // sea, airglow, night: the photograph, graded darker and cooler
  vec3 fine = max(a - low*1.15, 0.);
  vec3 sea = low*vec3(.30, .42, .62) + fine*.5;
  vec3 night = low*vec3(.30, .26, .30) + fine*1.3;
  float glow = smoothstep(-.034, -.012, up)*smoothstep(.013, .004, up);
  vec3 air = mix(low, a, .6)*vec3(1.55, 1.30, 1.05);
  vec3 rest = mix(up > 0. ? night : sea, air, glow)*uGlow*smoothstep(.0, .035, P.y);     // the photograph ends here
  return mix(rest, land, m) + air*uGlow*glow*m;
}


${n}
/* the name is written on the sky, so gravity bends it too */
float name(vec2 b){
  vec2 k = (b - uBox.xy)/uBox.zw + .5; vec4 t = texture(tName, vec2(k.x, 1. - k.y));
  return max(t.r*smoothstep(uReveal + .15, uReveal - .03, b.x), t.g*uSub*.82)*uName;
}
vec4 figure(vec2 u){
  vec2 q = (u - vec2(0., ground - .0006))/uFigS;
  if(abs(q.x) > .46 || q.y < -.01 || q.y > 2.12) return vec4(0.);
  Hit h = find(q, 1./(uR.y*uSS*uFigS)); if(h.a <= 0.) return vec4(0.);
  // The only light comes from the ring ahead, so it wraps the edges and the tops of things.
  float dx = uGap.x - u.x, m = h.m; vec3 n = h.n, al = cloth(h);
  float key = smoothstep(-.20, .95, dot(n, normalize(vec3(dx*1.3, 1., .66)))); key *= key;
  float rim = pow(clamp(1. + n.y, 0., 1.), 3.4);
  rim *= clamp(.55 + .75*dot(normalize(n.xz + 1e-4), normalize(vec2(dx*2.4, 1.))), 0., 1.)*mix(.10, 1., smoothstep(.15, 1.4, h.body.z));
  vec3 c = al*(vec3(.55, .68, 1.)*.016*uForm + GOLD*uLight*7.*key);
  c += GOLD*mix(vec3(1.), al*8., .4)*rim*sheen(h)*uLight*2.1;
  if(m > 5.5 && m < 6.5) c += vec3(.62, .10, .035)*uLight*.40;     // light through an ear
  return vec4(c, 1.)*h.a;
}
void main(){
  vec2 u = SCREEN; float px = 1./uR.y; ground = uGround;
  vec3 col = vec3(0.); float ink = 0., cover = uPart > 1.5 ? 0. : 1.;
  if(uEarth < 1.){
    vec2 d = u - uGap; float q = max(length(d), 1e-4); vec2 dir = d/q;
    if(uPart < 1.5){
    // The lens equation for a point mass. Things further away are bent a little more.
    float e2 = uE*1.10, m = q - uE*uE/q, m2 = q - e2*e2/q;
    vec3 s = sky(uSkyC + dir*m, uSkyC + dir*m2);
    ink = name(uGap + dir*m); s = mix(s, INK, ink);
    if(uE > .002){
      float a0 = min(.44*uE, .10), a1 = min(.20*uE, .040), r = q - uE;
      s *= mix(1., smoothstep(uE - a0, uE - a1, q), smoothstep(0., .03, uE));
      float n = smoothstep(.25, .75, fbm(dir*1.7 + vec2(uT*.05, 4.)));
      float edge = exp(-abs(r)/.0030)*.038*n;
      float air = exp(-max(r, 0.)/.0055)*step(0., r) + exp(-max(-r, 0.)/.034)*step(r, 0.);
      s += mix(vec3(1., .85, .70)*edge, vec3(1., .42, .13)*air*.26, uWarm)*uForm;
    }
    col = s;
    }
    float reach = exp(-pow((u.x - uGap.x)*1.05, 2.));
    if(ground > -.95 && uPart < 1.5) col += GOLD*uLight*reach*.016*exp(-max(u.y - swell(u.x), 0.)*15.);     // light in the air
    if(ground > -.95 && abs(uPart - 1.) > .5){
      float g = crest(u.x), v = g - u.y;
      if(v > -px){
        // how far we have walked down from the crest towards the camera
        float w = sqrt(2.4*max(v, 0.) + 4e-6), fp = px*1.2/w;
        vec2 P = vec2(u.x*(1. - .35*w), w); float ee = max(.0035, fp*.5);
        vec3 rl = relief(P, fp, ee); float h = rl.x, hx = rl.y, hw = rl.z;
        float l = max(dot(normalize(vec3(-hx, -hw, 1.15)), normalize(vec3((uGap.x - u.x)*.8, -1., .15 - w*.62))), 0.);
        // two legs stand between the light and us
        float sx = u.x + uGap.x*.8*w, soft = .003 + .045*w, hw2 = .0085 + .012*w;
        l *= 1. - .93*max(smoothstep(hw2 + soft, hw2 - soft*.5, abs(sx + .0145)), smoothstep(hw2 + soft, hw2 - soft*.5, abs(sx - .0195)));
        vec3 soil = vec3(.92, .86, .80)*(l*l*1.7 + l*.12)*exp(-w*w*8.)*(1. - .80*exp(-pow((u.y - ground + .078)/.050, 2.) - pow(u.x/.52, 4.)))*reach*GOLD*uLight*1.25 + vec3(.55, .68, 1.)*.0016*uForm*(.4 + h*9.);
        float k = smoothstep(-px, px, v); col = mix(col, soil, k); cover = mix(cover, 1., k);
      }
      if(abs(u.x) < .46*uFigS && u.y < ground + 2.12*uFigS && u.y > ground - .01){
        vec4 f = vec4(0.); int N = int(uSS);
        for(int i = 0; i < N; i++) for(int j = 0; j < N; j++) f += figure(u + (vec2(i, j) + .5 - .5*uSS)*px/uSS);
        f /= uSS*uSS; col = col*(1. - f.a) + f.rgb; cover = cover*(1. - f.a) + f.a;
      }
    }
  }
  if(uEarth > 0.) col = mix(col, earth(u), uEarth);
  o = vec4(max(col, 0.), cover + ink*(1. - uEarth))*uFade;
}`,er=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec4 aMote; uniform vec2 uR; out vec2 q; flat out float vL; flat out float vPx;
void main(){ float w = aMote.z + 1.5/uR.y; q = p*w/aMote.z; vL = aMote.w; vPx = 1./(uR.y*aMote.z); vec2 s = aMote.xy + p*w; gl_Position = aMote.w < .0005 ? vec4(9.) : vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.); }`,tr=`${m}in vec2 q; flat in float vL; flat in float vPx; uniform vec3 uTint; out vec4 o; void main(){ o = vec4(uTint*vL*smoothstep(1. + vPx*.5, .2, length(q)), 0.); }`,nr=Array.from({length:18},(e,t)=>{let n=e=>Math.sin(t*127.1+e*311.7)*43758.5453%1;return{x:Math.abs(n(1))*2.2,y:Math.abs(n(2))*1.4,z:.4+Math.abs(n(3))}}),rr=(e,t)=>(e%t+t)%t,ir=(e,{name:t,line:n,family:r,stacked:i})=>{e.width=i?2048:4096,e.height=i?1280:1024;let a=e.getContext(`2d`),o=e.width;a.fillStyle=`#000`,a.fillRect(0,0,o,e.height),a.globalCompositeOperation=`lighter`,a.textAlign=`center`,a.textBaseline=`alphabetic`;let s=i?t.split(` `):[t],c=s.reduce((e,t)=>t.length>e.length?t:e);a.font=`200 400px ${r}`;let l=Math.floor(400*o*(i?.94:.8936)/a.measureText(c).width);return a.font=`200 ${l}px ${r}`,a.fillStyle=`#f00`,s.forEach((e,t)=>a.fillText(e,o/2,i?400+t*l*.98:520)),a.fillStyle=`#0f0`,a.font=`italic 300 ${i?132:196}px ${r}`,a.fillText(n,o/2,i?1130:846),e},ar={images:[`deepfield`,`earth`,`earth-mask`],create(e,t){let n=e.program(dn,void 0,`gap`),r=e.program(tr,er,`motes`),i=new Float32Array(nr.length*4);i.moving=!0;let a=e.instances([[1,4,i]],nr.length),o=document.createElement(`canvas`),s=null,c=null;return{ready:()=>n.ready()&&r.ready(),setName(e){c=e,s=null},draw(l,u,d={}){let f=u.aspect<1.05;s&&s.stacked===f||(s&&e.gl.deleteTexture(s.tex),s={...e.picture(ir(o,{...c,stacked:f})),stacked:f});let p=ln(l,h(u.aspect/1.72,.62,1.6)),m=(1-X(V(l,6.6,8.2)))*X(V(l,3.6,5))*(d.free??1),g=(d.x??p.x)+u.ptr[0]*.05*m,_=(d.y??p.y)+u.ptr[1]*.03*m;d.drop&&(p.u.uGround-=d.drop);let v=f?u.aspect*.96:Math.min(1.56,u.aspect*.92);n.use({...u.common,...p.u,GOLD:[1,.74,.46],uPart:d.part??0,uFade:d.fade??1,...d.u,...K({time:u.time,lift:p.lift,head:p.head}),uYaw:0,uFront:0,uSS:u.fine?2:1,uGap:[g,_],uSkyC:[g,_>-.3?_:-.3-(1-Math.exp(_+.3))*.35],uBox:[0,-.035,v,v*(f?.625:.25)]},{tSky:t.deepfield,tEarth:t.earth,tMask:t[`earth-mask`],tName:s}),e.fill();let y={...p.u,GOLD:[1,.74,.46],...d.u},b=.045*y.uLight*(1-y.uWarm)*(1-y.uEarth)*(d.fade??1)*(d.dust??1);d.part===1||b<.001||(nr.forEach((e,t)=>{i.set([rr(e.x+u.time*.011*e.z,2.2)-1.1,rr(e.y+u.time*.007*e.z+(y.uGround+.2)*e.z*.6,1.4)-.7,.001+.0022*e.z*e.z,b*(.6+.4*Math.sin(u.time*.8+t*2))],t*4)}),a.update(0,i),e.blend(`add`),r.use({uR:u.R,uTint:y.GOLD}),a.draw(),e.blend(`over`))}}}},or=`${g}
uniform float uTop, uAt, uFade, uLike; uniform vec3 uRim;
${un}
void main(){
  vec2 u = SCREEN; ground = uTop; float px = 1./uR.y, x = u.x - uAt;
  float n = (fbm(vec2(x*16., 3.)) - .5)*.0075 + (vn(vec2(x*120., 8.)) - .5)*.0016;
  float g = uTop - (1.9 - sqrt(max(3.61 - x*x, 0.))) + n*smoothstep(.015, .09, abs(x));
  if(uLike > 0.) g = mix(g, crest(u.x), uLike);          // on the way back it becomes the ground we started from
  float v = g - u.y, a = smoothstep(-px, px, v);
  float grit = .4 + .9*vn(vec2(x*190., v*900.));
  vec3 c = uRim*(exp(-max(v, 0.)*150.)*grit*.7 + exp(-max(v, 0.)*22.)*.05*grit)*exp(-x*x*2.2);
  o = vec4(c, 1.)*a*uFade;
}`,sr=e=>{let t=e.program(or,void 0,`ledge`);return{ready:t.ready,draw(n,{top:r,at:i=0,rim:a=[.1,.1,.1],fade:o=1,like:s=0}){r<-.52||o<=0||(t.use({...n.common,uTop:r,uAt:i,uRim:a,uFade:o,uLike:s}),e.fill())}}},cr=`${g}
uniform vec4 uBox; uniform vec3 uInk; uniform float uFade;
void main(){ vec2 d = (abs(SCREEN - uBox.xy) - uBox.zw)*uR.y; float e = max(d.x, d.y);
  o = vec4(uInk*(smoothstep(1.3, .4, abs(e)) + .10*exp(-abs(e)*.10))*uFade, 0.); }`,lr=e=>{let t=e.program(cr,void 0,`door`);return{ready:t.ready,draw(n,{x:r,y:i,w:a,h:o,ink:s,fade:c=1}){c<=0||(t.use({...n.common,uBox:[r,i,a,o],uInk:s,uFade:c}),e.fill())}}},ur=`const float IN = 2.75, OUT = 10.5;`,dr=`${g}${ur}
float swirl(float r, float w, float seed){ vec2 c = vec2(cos(w), sin(w));
  float a = fbm3(vec3(r*1.5 + seed, c*(.9 + .10*r)), 3);
  float b = fbm3(vec3(r*6.5 - seed + a*2.2, c*(.8 + .07*r)*1.7), 3), d = fbm3(vec3(r*19. + seed*3. + a*3., c*(.6 + .05*r)*2.6), 2);
  return a*.34 + b*.42 + d*.36; }
void main(){ vec2 k = gl_FragCoord.xy/uR; float r = mix(IN, OUT, k.x), w = k.y*6.2831853; o = vec4(swirl(r, w, 9.), swirl(r, w, 2.), 0., 1.); }`,ei=`${g}${ur}
uniform vec2 uAt; uniform float uUnit, uDist, uFire, uGlow, uFade, uSteps; uniform vec3 uEye, uRight, uUp; uniform sampler2D tThreads;
// The threads at one radius and angle, sheared by the turning of the disc. dx, dy: what one pixel covers here.
vec2 threads(float r, float an, float turn, float shear, vec2 dx, vec2 dy){
  const vec2 K = vec2(1./(OUT - IN), 1./6.2831853);
  return textureGrad(tThreads, vec2(r - IN, an + turn)*K, vec2(dx.x, dx.y + dx.x*shear)*K, vec2(dy.x, dy.y + dy.x*shear)*K).rg; }
// What the disc gives off at one point, towards us along v. s: the size of a pixel.
vec4 disc(vec3 q, vec3 v, float s){
  float r = length(q.xz), an = atan(q.z, q.x); if(r < IN || r > OUT) return vec4(0.);
  float om = .7071*pow(r, -1.5), P = 30., t = uT*2.2, f = fract(t/P), g = fract(t/P + .5);
  vec2 e = q.xz/r, tl = v.xz/(abs(v.y) < .06 ? (v.y < 0. ? -.06 : .06) : v.y), gx = (uRight.xz - tl*uRight.y)*s, gy = (uUp.xz - tl*uUp.y)*s;
  vec2 dx = vec2(dot(gx, e), dot(gx, vec2(-e.y, e.x))/r), dy = vec2(dot(gy, e), dot(gy, vec2(-e.y, e.x))/r);
  float sg = P*(g - .5), sf = P*(f - .5), k = -1.5*om/r;
  float n = mix(threads(r, an, om*sg, k*sg, dx, dy).r, threads(r, an, om*sf, k*sf, dx, dy).g, 1. - abs(1. - 2.*f));
  float x = (r - IN)/(OUT - IN), heat = pow(IN/r, 1.9)*smoothstep(0., .05, x);
  // It is orbiting fast: the side coming at us is brighter and hotter.
  float sp = sqrt(.5/max(r - 1., .3)); vec3 dir = vec3(-q.z, 0., q.x)/r; float D = sqrt(max(1. - sp*sp, .05))/(1. + sp*dot(dir, v)*.75), boost = D*D*D;
  float thread = smoothstep(.40, .74, n + .10*(1. - x) - .13*x), body = .05 + thread*thread*1.5 + .22*smoothstep(.30, .60, n);
  float tone = heat*boost*body*1.7;
  vec3 c = mix(vec3(.80, .085, .006), vec3(1., .30, .035), smoothstep(.0, .09, tone)); c = mix(c, vec3(1., .56, .19), smoothstep(.07, .45, tone)); c = mix(c, vec3(1., .86, .66), smoothstep(.45, 1.7, tone));
  // Catching fire: from the inside out, along a spiral.
  float front = uFire*1.75 - .13 - x - .10*sin(an + 5.*x + uT*.6), lit = smoothstep(0., .16, front), spark = exp(-pow((front - .05)/.05, 2.))*step(uFire, .999)*smoothstep(0., .04, uFire);
  float rim = smoothstep(1., .45, x);
  return vec4(c*(tone*2.3*rim*lit + (.25 + body)*spark*rim*1.8), clamp((.16 + 1.1*body)*lit*rim*smoothstep(0., .05, x), 0., .95));
}
// Follows one ray backwards, from the eye along rd. a: how much of what lies behind still gets through.
vec4 trace(vec3 ro, vec3 rd, float jit){
  float b0 = length(cross(ro, rd)); vec3 col = vec3(0.); float T = 1., s = 1./(uR.y*uUnit);
  if(b0 < 12.2){
    float back = -dot(ro, rd); vec3 p = ro + rd*max(back - sqrt(max(150. - b0*b0, 0.)), 0.), v = rd; vec3 h = cross(p, v); float h2 = -1.5*dot(h, h), r = length(p);
    p += v*jit*.25; vec3 a = h2*p/(r*r*r*r*r); int N = int(uSteps);
    for(int i = 0; i < N; i++){
      float dt = clamp(.115*r*(r < 4. ? .62 : 1.), .045, 1.3); if(abs(v.y) > 1e-4){ float hit = -p.y/v.y; if(hit > .02 && hit < dt*1.6) dt = max(hit*1.02, .03); }
      vec3 v1 = v + a*dt*.5, q = p + v1*dt; float r1 = length(q); a = h2*q/(r1*r1*r1*r1*r1); vec3 w = v1 + a*dt*.5;
      if(p.y*q.y < 0.){ vec4 e = disc(mix(p, q, p.y/(p.y - q.y)), normalize(v), s); col += e.rgb*T; T *= 1. - e.a; s *= 2.5; }
      // a thin haze above and below the disc
      float x = (r1 - IN)/(OUT - IN), z = abs(q.y)/(.10*r1), n = IN/r1; if(z < 3. && x > -.1 && x < 1.) col += vec3(1., .30, .055)*exp(-z*z)*n*n*(1. - x)*smoothstep(-.1, .2, x)*dt*.030*T*smoothstep(0., .3, uFire*1.65 - .1 - x);
      p = q; v = w; r = r1;
      if(r < 1.03 || r > 10.9 && dot(p, v) > 0. || T < .02) break;
    }
    if(r < 2.4) T = 0.;     // it fell in, or is still circling
  }
  return vec4(col, T);
}
void main(){
  vec2 d = (SCREEN - uAt)/uUnit; vec3 ro = uEye*uDist; float r = length(d), px = 1./(uR.y*uUnit), jit = h21(gl_FragCoord.xy); vec4 c = vec4(0.);
  // Light that has circled the hole arrives as rings thinner than a pixel, just outside the dark. There, and when all of it is small, look more closely.
  int n = max(int(clamp(ceil(px/.025), 1., 6.)), abs(r - 2.615) < .012 + px ? 14 : abs(r - 2.66) < .07 + px ? 4 : 1); vec2 out1 = d/max(r, .1)*px, side = vec2(-out1.y, out1.x);
  for(int i = 0; i < n; i++){ float k = float(i), g = fract(k*.618); vec2 e = n > 1 ? d + out1*((k + .5)/float(n) - .5) + side*(g - .5) : d; c += trace(ro, normalize(uRight*e.x + uUp*e.y - ro), fract(jit + g))/float(n); }
  float q = max(r - 2.6, 0.); c.rgb += vec3(1., .42, .12)*uGlow*uFire*(.016*exp(-q*.30) + .006*exp(-q*.10))*smoothstep(2.6, 6.5, r)*c.a;
  o = vec4(max(c.rgb, 0.), 1. - c.a)*uFade;
}`,ti=(e,t=0,n=0)=>{let[r,i,a,o]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)],s=[a,0,-o],c=[-i*o,r,-i*a],[l,u]=[Math.cos(n),Math.sin(n)];return{eye:[r*o,i,r*a],r:s.map((e,t)=>e*l+c[t]*u),u:c.map((e,t)=>e*l-s[t]*u)}},ni=e=>{let{gl:t}=e,n=e.program(ei,void 0,`hole`),r=e.program(dr,void 0,`threads`),i=null,a=()=>{let n=t.getParameter(t.FRAMEBUFFER_BINDING),a=t.getParameter(t.VIEWPORT),o=i=e.layer(2048,1024,{format:t.RG16F,mips:!0});e.target(o),e.blend(null),r.use({uR:[o.w,o.h]}),e.fill(),o.finish(),t.bindFramebuffer(t.FRAMEBUFFER,n),t.viewport(...a),e.blend(`over`)};return{ready(){return!i&&n.ready()&&r.ready()&&a(),!!i},draw(t,{at:r,unit:o,up:s,turn:c=0,roll:l=0,dist:u=24,fire:d=1,glow:f=1,fade:p=1}){if(p<=0)return;i||a();let{eye:m,r:h,u:g}=ti(s,c,l);n.use({...t.common,uAt:r,uUnit:o,uDist:u,uEye:m,uRight:h,uUp:g,uFire:d,uGlow:f,uFade:p,uSteps:t.fine?150:92},{tThreads:i}),e.fill()}}},Z=[.2203,.2203,.2206,.2214,.2224,.2233,.2237,.2235,.2227,.2212,.2187,.2164,.2151,.2146,.2141,.2135,.2131,.2128,.2128,.2131,.2135,.2136,.2136,.2133,.2128,.2122,.2117,.2116,.2121,.2126,.2132,.2141,.2147,.2152,.2156,.2159,.2162,.2166,.2166,.2162,.2159,.2159,.2159,.2163,.2176,.2211,.23,.2378,.2407,.2431,.247,.2516,.2532,.2556,.2623,.2671,.2685,.2696,.2711,.2723,.273,.2737,.2754,.2777,.279,.2793,.2794,.2794,.2794,.2793,.279,.2783,.2776,.2775,.2783,.2795,.2809,.2823,.2836,.285,.2864,.2878,.289,.2901,.2909,.2917,.2925,.2931,.2936,.294,.2946,.2953,.2959,.2961,.2958,.2957,.2957,.296,.2961,.2957,.2951,.2944,.2941,.294,.2938,.2933,.2928,.2926,.2928,.2929,.2933,.2939,.2947,.2956,.2965,.2977,.2991,.3005,.3016,.3024,.3032,.3041,.305,.3058,.3065,.3073,.3079,.3083,.3086,.3086,.3085,.3083,.308,.3074,.3061,.3047,.3039,.3027,.3013,.3,.2972,.2925,.2876,.283,.2801,.2781,.2769,.2762,.2755,.2756,.2856,.3247,.3599,.3695,.3729,.3755,.378,.3806,.3834,.3866,.3896,.3928,.3968,.4006,.4037,.4061,.4082,.4104,.413,.4155,.4174,.4189,.4205,.4221,.4234,.4244,.4253,.426,.4267,.4278,.4292,.4308,.4328,.4351,.4373,.4394,.441,.4423,.4437,.4452,.4465,.4472,.4475,.4479,.4484,.4486,.4488,.4493,.4498,.4507,.4516,.4523,.4525,.4525,.4527,.453,.4532,.4537,.4543,.4547,.4547,.4547,.4545,.4542,.4541,.4538,.4535,.4531,.4527,.4523,.4518,.4513,.4507,.4501,.4494,.4488,.4484,.448,.4477,.4472,.4465,.4456,.4444,.443,.4413,.4396,.4381,.4367,.4352,.4336,.432,.4304,.429,.4281,.4277,.4272,.4264,.4254,.4245,.4235,.4228,.4223,.4222,.4221,.4219,.4215,.4208,.4201,.4192,.4178,.4163,.4154,.4146,.4138,.4132,.4128,.4123,.412,.4117,.4115,.4114,.4113,.4108,.4101,.4094,.4083,.4069,.4055,.4042,.4029,.4019,.401,.3998,.3983,.397,.3964,.3965,.3965,.3959,.3957,.396,.3956,.3949,.3942,.3937,.3932,.3927,.3924,.3924,.3922,.3919,.3915,.3905,.389,.388,.3874,.387,.3869,.3868,.3862,.385,.3839,.383,.3823,.3818,.3816,.3812,.3805,.3798,.3791,.3781,.3761,.3731,.3711,.3699,.3685,.3671,.3656,.3642,.3631,.3626,.3624,.3618,.3608,.3599,.3592,.3587,.3582,.3577,.3572,.3563,.3551,.3542,.3536,.3533,.3534,.3536,.3533,.3531,.3533,.3538,.3544,.3552,.3562,.3573,.3583,.3593,.3605,.3616,.3624,.3627,.3633,.3649,.3671,.3693,.3716,.3738,.376,.378,.3794,.3803,.381,.3823,.3847,.3867,.3877,.389,.3908,.3921,.3927,.3929,.393,.3935,.3947,.3961,.3975,.3985,.399,.3992,.3997,.4003,.4011,.402,.4029,.4037,.4044,.4055,.4072,.4098,.4128,.4159,.4185,.4204,.4217,.4223,.422,.4218,.4222,.4229,.4235,.4237,.4231,.4218,.4204,.4195,.4193,.4193,.419,.4184,.4178,.4174,.4168,.4163,.4158,.4151,.4143,.4137,.4132,.4124,.4113,.4102,.409,.4078,.4069,.4065,.4066,.4073,.4082,.4089,.4094,.4097,.4098,.4097,.4095,.4094,.4098,.4105,.4107,.4103,.4097,.4093,.4092,.4094,.4098,.4097,.4085,.407,.4062,.4055,.4038,.4017,.4006,.4011,.4029,.4044,.4053,.4062,.4072,.4087,.4106,.4128,.4151,.4166,.4173,.4181,.4186,.4184,.4178,.417,.4163,.4161,.4168,.4181,.4196,.4209,.4222,.4244,.4272,.4287,.429,.4296,.4313,.4351,.4394,.4416,.4431,.4446,.4455,.446,.4463,.4467,.4473,.447,.4447,.4415,.4391,.4376,.4367,.4359,.435,.4342,.4337,.4332,.4327,.432,.4312,.4305,.4299,.4294,.4287,.4282,.4278,.4278,.4278,.4282,.4289,.4296,.4301,.4307,.4318,.4329,.4333,.4331,.4326,.4315,.4291,.4258,.4229,.4211,.4199,.4192,.4188,.4181,.4169,.4156,.4144,.4133,.4123,.4115,.4106,.4093,.4075,.4055,.4041,.4033,.4024,.4006,.3982,.3964,.3955,.3948,.3941,.3934,.3931,.3934,.3942,.3953,.397,.3993,.4009,.4012,.401,.4008,.4009,.4015,.4021,.4022,.4019,.4015,.4008,.3999,.3993,.399,.3987,.3986,.3984,.3979,.3968,.3953,.3938,.3926,.3915,.3901,.3886,.3874,.3866,.3858,.3846,.3831,.3815,.3802,.3791,.378,.3763,.3759,.3768,.3773,.3774,.3774,.3763,.3741,.3711,.3681,.3651,.3616,.357,.3532,.3511,.3498,.3489,.3485,.3481,.3475,.3469,.3463,.346,.3457,.3455,.3452,.345,.3446,.3442,.3432,.342,.3408,.34,.3396,.3394,.3391,.3382,.3364,.3339,.3319,.3309,.3305,.3305,.3308,.331,.3308,.3303,.3297,.3294,.3292,.3289,.3288,.3288,.3288,.3288,.3289,.3292,.3297,.33,.3298,.3292,.3286,.3277,.3262,.3243,.3236,.3242,.3248,.3249,.3246,.324,.3233,.3229,.323,.3232,.3235,.3237,.3238,.3236,.3233,.3233,.3237,.3241,.3243,.3244,.3247,.3254,.3262,.3268,.3263,.3249,.3234,.323,.3234,.3236,.3229,.3215,.3195,.315,.3111,.3095,.3081,.3067,.305,.3032,.3013,.2996,.2979,.2958,.2928,.29,.2882,.2868,.2854,.2837,.2815,.2791,.277,.2752,.2738,.2727,.2713,.2696,.2679,.2663,.2647,.263,.2609,.2586,.2565,.2548,.2531,.2512,.249,.2467,.244,.241,.2385,.2367,.2349,.233,.2316,.2308,.2303,.23,.2304,.2315,.2323,.2321,.2313,.2304,.2295,.2284,.2275,.2267,.2258,.2249,.2239,.2228,.2214,.2197,.2179,.2165,.2156,.2154],ri=1779/3072,ii=`${g}
uniform vec4 uCam;                 // centre x, y and height of view, in photograph widths; sky's share of the movement
uniform vec3 uArc; uniform vec2 uHand, uShift; uniform float uMorph, uCover, uLit, uIR, uThin, uRim, uStarUp;
uniform vec4 uN4[4]; uniform float uThread;
uniform sampler2D tDust, tStars, tSky, tMap, tEdge, tRidge;
const float TALL = ${ri.toFixed(5)};
vec2 uv(vec2 P){ return vec2(P.x, P.y/TALL); }
void main(){
  vec2 u = SCREEN; float px = 1./uR.y;
  vec2 P = uCam.xy + vec2(u.x, -u.y)*uCam.z;
  // Where the ridge is on screen, and where the Earth's edge was. One becomes the other, middle first.
  vec4 line = texture(tRidge, vec2(P.x, .5))*TALL; vec2 rg = (uCam.y - line.xy)/uCam.z; float yr = rg.y;   // two heights, two slopes
  float ya = uArc.y + sqrt(max(uArc.z*uArc.z - (u.x - uArc.x)*(u.x - uArc.x), 0.));
  float m = smoothstep(0., 1., clamp(uMorph*1.55 - .55*smoothstep(0., .95, abs(u.x + .1)), 0., 1.)); m *= m*(3. - 2.*m);
  float E = mix(ya, yr, m), down = E - u.y;
  vec2 v = vec2(u.x, u.y - (E - yr)*(u.y < E ? exp(-max(down, 0.)*1.6) : 1.));
  P = uCam.xy + vec2(v.x, -v.y)*uCam.z;

  // Dust has height, so nearer folds slide further when we move.
  vec2 Q = P; for(int i = 0; i < 5; i++) Q = P + (texture(tMap, uv(Q)).g - .30)*uShift;
  vec4 M = texture(tMap, uv(Q)); float wall = smoothstep(.35, .65, M.r);
  float real = smoothstep(.93, 1., m), inside = atanh(clamp(textureLod(tEdge, uv(P - .16*uShift), 1.).r*2. - 1., -.995, .995))*.022/uCam.z;   // how deep in the dust we are
  vec2 S = P - uShift*uCam.w*.55;
  vec3 raw = lin(texture(tDust, uv(Q)).rgb); float L = lum(raw);

  // The light changes outwards from the hand on the wall.
  vec2 dh = u - uHand; float grain = uIR > 0. && uIR < 1. ? fbm(P*13.) - .5 : 0.;
  bool half0 = uIR < 1., half1 = uIR > 0.;
  float reach = uIR*2.35, dd = length(dh*vec2(.92, 1.)) + grain*.16, ir = smoothstep(0., .16, reach - dd)*step(.0001, uIR);
  float front = exp(-pow((reach - dd - .07)/.055, 2.))*smoothstep(0., .03, uIR)*(1. - smoothstep(.85, 1., uIR));

  // What an eye would see: a solid brown wall, lit from above, holding its secret.
  float e = .0030, deep = max(down, 0.); vec3 soft = lin(textureLod(tDust, uv(Q), 3.).rgb), wallEye = vec3(0.); float Ls = lum(soft);
  if(half0){
  float hx = texture(tMap, uv(Q + vec2(e, 0.))).g - texture(tMap, uv(Q - vec2(e, 0.))).g, hy = texture(tMap, uv(Q + vec2(0., e))).g - texture(tMap, uv(Q - vec2(0., e))).g;
  float shade = clamp(dot(normalize(vec3(-hx*1.7, -hy*1.7, .34)), normalize(vec3(.30, -.80, .50))), 0., 1.);
  float body0 = mix(L, Ls, .25);
  float wisp = fbm(Q*vec2(34., 46.) + 9.);
  wallEye = mix(vec3(.020, .012, .010), vec3(.36, .195, .105), smoothstep(.010, .40, body0 + .5*(L - Ls)))*(.12 + 1.05*shade*shade)*(.45 + .85*wisp)*(.26 + .95*exp(-deep*4.2));
  wallEye += vec3(1., .56, .28)*.30*exp(-mix(deep, max(inside, 0.), real)*30.)*(.25 + 1.1*shade)*(.5 + wisp);
  }
  vec3 skyRaw = lin(texture(tSky, uv(S)).rgb);
  vec3 skyEye = mix(vec3(lum(skyRaw)), skyRaw, .55)*vec3(.62, .80, .92)*.42;

  // What Webb saw.
  vec2 T = mix(S, Q - uShift*.35, wall);
  vec3 st = lin(texture(tStars, uv(T)).rgb); float sl = max(st.r, max(st.g, st.b));
  st *= 1. + 3.2*smoothstep(.25, .9, sl); st *= .80 + .35*sin(uT*1.7 + h21(floor(T*420.))*40.);
  vec3 wallIR = mix(vec3(L), raw, 1.12)*(.62 + 1.25*L), skyIR = skyRaw*1.06;
  float lateStar = h21(floor(T*230.)), appear = smoothstep(.0, .22, reach - dd - lateStar*.35)*step(.0001, uIR);
  vec3 stars = st*appear*(1. + 2.2*exp(-pow((reach - dd - lateStar*.35 - .16)/.09, 2.)));
  vec3 skyC = mix(skyEye, skyIR, ir) + lin(texture(tStars, uv(S)).rgb)*(.14 + 1.6*ir)*(1. - wall);
  vec3 dustC = mix(wallEye, wallIR, ir) + stars*wall*uStarUp + vec3(1., .62, .34)*front*(.10 + 1.1*Ls)*wall + vec3(.35, .55, 1.)*front*.05*(1. - wall);

  // Coming in, only the edge of the world is lit, exactly like the air above the Earth.
  float lit = smoothstep(0., 1., uLit*1.5 - .5*smoothstep(0., .9, deep + abs(u.x)*.25));
  float hard = smoothstep(.35, 1., m), edgeY = E + (rg.x - rg.y)*hard;
  float wallE = smoothstep(px*1.5, -px*1.5, u.y - edgeY); wall = mix(wallE, wall, real);
  vec3 col = mix(skyC*smoothstep(.15, 1., uLit), dustC*lit, wall);
  // How far we are above the edge: straight up while it is still a line, then to the true outline of the dust.
  float slope = line.w*m + (line.z - line.w)*hard, up = mix((u.y - edgeY)/sqrt(1. + slope*slope), -inside, real), above = max(mix(u.y - E, -inside, real), 0.);
  vec3 air = vec3(1., .36, .075)*(exp(-pow((up + .004)/.013, 2.))*.40 + exp(-above/.040)*smoothstep(.15, .09, above)*(1. - wall)*.10) + vec3(.50, .012, .008)*exp(-pow((u.y - E - .105)/.045, 2.))*.13*(1. - wall);
  col += air*uRim*(1. - .55*m);

  // Leaving: the dust thins from its darkest hollows until there is nothing behind it.
  float th = uThin*1.34 - .17, body = 1., stay = 1.;
  if(uThin > 0.){
    vec2 w = Q + .007*(vec2(fbm(Q*38.), fbm(Q*38. + 17.)) - .5); vec2 d = vec2(.0016, -.0016);   // torn into wisps
    float Lw = lum(lin(textureLod(tDust, uv(w + d.xx), 2.5).rgb) + lin(textureLod(tDust, uv(w + d.xy), 2.5).rgb) + lin(textureLod(tDust, uv(w + d.yx), 2.5).rgb) + lin(textureLod(tDust, uv(w + d.yy), 2.5).rgb))*.25;
    body = clamp(.18 + Lw*1.55 + .55*(fbm(w*9. + 3.) - .35) + .36*(fbm(w*52. + 5.) - .47) + .16*M.g, 0., 1.);
    stay = smoothstep(th - .10, th + .12, body);
    vec3 behind = mix(vec3(lum(stars))*vec3(.92, .97, 1.08), stars, .25)*wall*1.3*(1. - smoothstep(.35, .8, uThin));
    col = mix(behind, col*mix(1., .8 + 1.4*smoothstep(.2, 0., body - th), smoothstep(0., .12, uThin)), stay);
  }
  float cover = max(stay, .0);

  // Four agents, passing one thread between them.
  if(uN4[0].z > 0.){
    float glow = 0., line = 0.;
    for(int i = 0; i < 4; i++){
      vec2 a = uN4[i].xy, b = uN4[(i + 1) % 4].xy, ab = b - a; float k = clamp(uThread*4.6 - float(i), 0., 1.);
      float q = clamp(dot(u - a, ab)/dot(ab, ab), 0., k); float dl = length(u - a - ab*q);
      line += k*smoothstep(1.6*px, .2*px, dl)*(.30 + .5*exp(-pow((q - fract(uT*.22 + float(i)*.25))*9., 2.)));
      float dn = length(u - a); glow += uN4[i].z*(smoothstep(.0052, .0030, dn)*2.6 + .00006/(dn*dn + .00004));
    }
    col += vec3(1., .90, .72)*(line*.75 + glow)*stay;
  }
  o = vec4(max(col, 0.)*uCover, cover*uCover);
}`,ai=e=>{let t=h(e)*(Z.length-1),n=Math.min(Z.length-2,Math.floor(t));return y(Z[n],Z[n+1],t-n)*ri},oi=l([-.2,.4],[.5,.415],[1.35,.535],[2.2,.6],[3,.63]),si=l([-.2,.4],[.6,.385],[1.5,.36],[2.2,.34],[3.05,.045]),ci=l([-.2,.232],[.6,.238],[1.5,.262],[2.2,.285],[3,.375]),li=l([.05,.352],[.5,.385],[1.28,.487]),ui={id:`cliffs`,z:2,from:-.2,to:3.12,images:[`cliffs-dust`,`cliffs-stars`,`cliffs-sky`,`cliffs-map`,`cliffs-edge`],create(e,t,{walker:n}){let r=e.program(ii,void 0,`cliffs`),a=e=>Z.map((t,n)=>{let r=0,i=0;for(let t=-40;t<=40;t++){let a=Math.exp(-(t*t)/(2*e*e));r+=a*Z[h(n+t,0,Z.length-1)],i+=a}return r/i}),o=e=>e.map((t,n)=>(e[Math.min(n+1,e.length-1)]-e[Math.max(n-1,0)])/2*(e.length-1)),s=[a(5),a(14.5)],[l,u,d,f]=[...s,...s.map(o)],p=e.numbers(new Float32Array(l.flatMap((e,t)=>[e,u[t],d[t],f[t]])),Z.length);return{ready:r.ready,draw(a,o){let s=si(a)*(o.aspect<1?.92:1),l=s*o.aspect/2,u=h(oi(a)+o.ptr[0]*.004,Math.min(l,.5),Math.max(1-l,.5)),d=h(ci(a)-o.ptr[1]*.003,s/2+.002,ri-s/2-.002),f=li(a),m=((e,t)=>[(e-u)/s,(d-t)/s])(f,ai(f)+.0016),g=X(V(a,1.36,2.12)),_=(e=>dt(e).ring)(ae(M.cliffs+a)),v=1-c(a,2.45,2.75),b=o.aspect<1?0:Math.min(.42,o.aspect*.27),x=o.aspect<1?.3:.27,S=[[-.1,-.012],[-.022,.06],[.075,.032],[.03,-.05]].flatMap(([e,t],n)=>[b+e+.005*Math.sin(o.time*.6+n*2),x+t+.005*Math.cos(o.time*.5+n*1.7),c(a,1.62+n*.07,1.78+n*.07)*v,0]);r.use({...o.common,uCam:[u,d,s,.6],uArc:[_.x,_.y,_.r],uShift:[(.5-u)*.1-o.ptr[0]*.007,o.ptr[1]*.005],uMorph:V(a,.12,.72),uCover:c(a,-.12,.14),uLit:i(V(a,.3,1.05)),uRim:1-c(a,.55,1.15),uHand:[m[0]+.02,m[1]-.02],uIR:g,uStarUp:1,uThin:X(V(a,2.3,3.05)),uN4:new Float32Array(S),uThread:V(a,1.72,2.2)*v},{tDust:t[`cliffs-dust`],tStars:t[`cliffs-stars`],tSky:t[`cliffs-sky`],tMap:t[`cliffs-map`],tEdge:t[`cliffs-edge`],tRidge:p}),e.fill();let C=.0265/s,w=c(a,1.18,1.36);n.draw(o,{feet:[m[0],m[1]-.004],size:C,pose:ot(rt({phase:(f-.352)/.0185}),K({time:o.time,head:.1}),w),yaw:y(-Math.PI/2,0,w),fade:c(a,.62,.86)*(1-c(a,2.3,2.5)),rim:di(g),rimDir:[.35,1,1],key:[.5,.65,.9],keyDir:[.3,.6,1],amb:[.05,.05,.07]})}}}},di=e=>[.55+.5*e,.62+.45*e,.85+.6*e],ea=1480,ta=[2382,2078],na=9,ra=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec4 aBox; layout(location=2) in vec4 aPos;
uniform vec2 uR; uniform vec3 uEye; uniform float uExpo, uGrow; uniform vec4 uKeep;
out vec2 q; out vec2 k; flat out float vL; flat out float vTh;
void main(){
  float z = aPos.z - uEye.z, grow = uGrow;
  vec2 at = (aPos.xy - uEye.xy)/max(z, .001);
  vec2 half_ = aBox.zw/${ea}.*aPos.z/max(z, .001)*grow;
  q = p*grow; k = (aBox.xy + vec2(p.x, -p.y)*aBox.zw*grow)/vec2(${ta[0]}., ${ta[1]}.);
  float lit = clamp((uExpo - aPos.w)/.16, 0., 1.); vTh = mix(.95, -.24, lit); vL = lit*smoothstep(.10, .55, z);
  // galaxies too small for a pixel keep their light instead of flickering
  vec2 floor_ = vec2(.8/uR.y); vec2 big = max(half_, floor_); vL *= clamp(half_.x*half_.y/(big.x*big.y), .0, 1.);
  vec2 s = at + p*big; gl_Position = z < .08 || vL <= 0. ? vec4(9.) : vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.);
}`,ia=`${m}in vec2 q; in vec2 k; flat in float vL; flat in float vTh; out vec4 o; uniform sampler2D tSky; uniform float uGain;
${e}
void main(){
  float r = length(q); vec3 a = texture(tSky, k).rgb*smoothstep(1.55, .95, r);
  a *= smoothstep(vTh, vTh + .24, max(a.r, max(a.g, a.b)));
  vec3 c = lin(a); float l = lum(c); c = mix(vec3(l), c, mix(.5, 1.05, smoothstep(.01, .3, l))); c *= .95 + 3.4*smoothstep(.40, 1., l);
  o = vec4(c*vL*uGain, 0.);
}`,aa=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec4 aBox; layout(location=2) in vec4 aPos; layout(location=3) in vec2 aWhen;
uniform vec2 uR; uniform vec3 uEye; uniform float uAt, uOnly;
out vec2 q; flat out vec2 vHalf; flat out float vA;
void main(){
  float z = aPos.z - uEye.z, k = clamp((uAt - aWhen.x)/.13, 0., 1.), e = 1. - pow(1. - k, 3.);
  vec2 h = (max(aBox.zw, vec2(7.))*1.25 + 6.)/${ea}.*aPos.z/max(z, .001)*mix(2.3, 1., e);
  vA = k*(1. - smoothstep(aWhen.y, aWhen.y + .12, uAt))*smoothstep(.12, .6, z);
  h = max(h, vec2(5./uR.y)); vHalf = h*uR.y; vec2 grow = 1. + 2.5/vHalf; q = p*grow;
  vec2 s = (aPos.xy - uEye.xy)/max(z, .001) + p*h*grow; gl_Position = z < .1 || vA <= 0. ? vec4(9.) : vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.);
}`,oa=`${m}in vec2 q; flat in vec2 vHalf; flat in float vA; out vec4 o; uniform vec3 uInk;
void main(){ vec2 d = abs(abs(q) - 1.)*vHalf; vec2 in_ = step(abs(q), 1. + .75/vHalf);
  float l = max(smoothstep(1.15, .35, d.x)*in_.y, smoothstep(1.15, .35, d.y)*in_.x); o = vec4(uInk*l*vA, 0.); }`,sa=(e,t)=>{let n=i(V(e,2.02,2.72)),r=o(.022,1.1*Math.max(.55,t*.55),n**.9);return{x:0,y:.04*(1-n),h:r,w:r*y(1,Math.max(1,t),n),k:n}},ca=l([-.6,-.9],[.4,-.35],[1.4,.15],[2,.55],[2.72,5.4]),la={id:`deepfield`,z:1,from:-.55,to:2.74,images:[`deepfield`],data:[`galaxies`],create(e,t,{walker:n,ledge:r},a){let o=a.galaxies,s=o.length/4,l=u(11),d=[],f=[],p=[];for(let e=0;e<s;e++){let t=o[e*4]/32e3*ta[0],n=o[e*4+1]/32e3*ta[1],r=o[e*4+2]/8,i=o[e*4+3]/8,a=h(Math.max(r,i)/34),c=1.6+7.4*l()**.55*(1-.72*a),u=[(t-ta[0]/2)/ea,-(n-ta[1]/2)/ea];d.push(t,n,r,i),f.push(u[0]*c,u[1]*c,c,(e/s)**.8*.82),p.push({i:e,d:u,z:c,r:Math.max(r,i)})}for(let e=0;e<s*2;e++){let e=Math.floor(120+l()*(s-120)),t=na+l()*9;d.push(...d.slice(e*4,e*4+4)),f.push((l()-.5)*3.4*t,(l()-.5)*1.7*t,t,.35+l()*.5)}let m=e.instances([[1,4,new Float32Array(d)],[2,4,new Float32Array(f)]],s*3),g=p.slice(20,160).sort((e,t)=>Math.hypot(...e.d)-Math.hypot(...t.d))[0],_=[];for(let e of p.slice(3,420)){if(_.length>=30)break;e===g||Math.abs(e.d[0])>.72||Math.abs(e.d[1])>.44||_.every(t=>Math.hypot(t.d[0]-e.d[0],t.d[1]-e.d[1])>.13)&&_.push(e)}_.sort(()=>l()-.5);let v=[..._,g],b=e.instances([[1,4,new Float32Array(v.flatMap(e=>d.slice(e.i*4,e.i*4+4)))],[2,4,new Float32Array(v.flatMap(e=>f.slice(e.i*4,e.i*4+4)))],[3,2,new Float32Array(v.flatMap((e,t)=>e===g?[1.72,9]:[.95+t*.027,t%4==2?1.16+t*.027:1.86+l()*.12]))]],v.length),x=e.program(ia,ra,`galaxies`),S=e.program(oa,aa,`frames`),C=0;return{ready:()=>x.ready()&&S.ready(),draw(a,o){let s=a>.05&&a<2;C=h(C+o.dt*(s?o.speed<.05?.16:.02:-.4),0,.55);let l=h(c(a,-.1,.35)*.05+.9*X(V(a,.15,1.45))+C*c(a,.05,.4),0,1),u=sa(a,o.aspect),d=ca(a),f=i(V(a,1.35,2.15)),p=g.z-d,_=[y(.12*Math.sin(a*.7),g.d[0]*g.z-u.x*p,f)+o.ptr[0]*.06*(1-f),y(.03,g.d[1]*g.z-u.y*p,f)+o.ptr[1]*.035*(1-f),Math.min(d,g.z-.35)];e.blend(`add`),x.use({uR:o.R,uEye:_,uExpo:l,uGrow:1.55,uGain:1.15},{tSky:t.deepfield}),m.draw(),S.use({uR:o.R,uEye:_,uAt:a,uInk:[.95,.9,.82]}),b.draw(),e.blend(`over`);let v=-.335-.4*X(V(a,1.75,2.3))+.012*o.ptr[1],w=.02+l*.6,T=o.aspect<1?0:-.02;r.draw(o,{top:v,at:T,rim:[.32*w,.36*w,.46*w],fade:c(a,-.2,.2)}),n.draw(o,{feet:[T+.005,v-.004],size:.112,pose:q({time:o.time,head:.36}),yaw:.35,rim:[.8*w,.9*w,1.2*w],key:[.16*w,.18*w,.25*w],keyDir:[.1,1,.8],amb:[.012,.014,.02],fade:c(a,0,.3)})}}}},ua=1.25,da=`${m}${e}
layout(location=0) in vec2 p; layout(location=1) in vec4 aStar; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aGeo;
uniform vec2 uR; uniform float uT, uFar, uMorph, uDark, uZoom, uLast, uDim, uTurnStars; uniform vec3 uGlobe; uniform vec4 uTurn; uniform vec4 uGone4[1];
out vec2 q; flat out vec3 vC; flat out float vCore;
vec3 turn(vec3 v){ v.xz = mat2(uTurn.x, uTurn.y, -uTurn.y, uTurn.x)*v.xz; v.yz = mat2(uTurn.z, uTurn.w, -uTurn.w, uTurn.z)*v.yz; return v; }
void main(){
  float r1 = aCol.w, r2 = fract(aCol.w*57.31), last = step(aGeo.w, -.5);
  float m = smoothstep(0., 1., clamp(uMorph*1.7 - r1*.7, 0., 1.));
  float c = cos(uTurnStars), s = sin(uTurnStars); vec3 st = aStar.xyz; st.xz = mat2(c, -s, s, c)*st.xz;
  vec3 A = st - vec3(0., 0., uFar), n = turn(aGeo.xyz), B = vec3(uGlobe.xy, -uGlobe.z) + n*uZoom;
  vec3 V = mix(A, B, m); V.xy += vec2(-(B - A).y, (B - A).x)*.16*sin(3.14159*m)*(r2 - .35);
  // the last lamp stays, even when the globe has passed us
  float z = -V.z; if(last > .5) z = max(z, .3); vec2 at = V.xy/max(z, .01)*${ua}; vec3 toEye = normalize(-B);
  float mag = aStar.w, face = smoothstep(.0, .16, dot(n, toEye));
  float starPx = (.0011 + .0060*mag*mag)*2.0/max(z, .16)*uR.y*.5, lampPx = uR.y*(.0011 + .0010*abs(aGeo.w))*mix(1., 1.35, r2);
  float px = mix(min(starPx, uR.y*.05), lampPx, m), draw = max(px, .75);
  float tw = 1. + .25*sin(uT*(1.5 + 3.*r1) + r2*40.);
  vec3 lamp = mix(vec3(1., .60, .27), vec3(1., .88, .70), r2*r2)*(.30 + 1.5*abs(aGeo.w))*mix(.8, 1., tw);
  vec3 tint = max(mix(vec3(lum(aCol.rgb)), aCol.rgb, 2.6), 0.); vec3 star = tint*(.20 + 4.2*mag*mag*mag)*tw*mix(.55, 1., smoothstep(.2, 1.6, z));
  vC = mix(star*smoothstep(.02, .30, z)*uDim, lamp*face*1.25*uDim, m)*min(1., (px*px)/(draw*draw));
  // one window after another: a flicker, then nothing
  float when = r1*.93 + .02, off = smoothstep(when, when + .012, uDark); vC *= 1. - off*(1. - last);
  vC *= 1. - (1. - last)*step(when - .03, uDark)*step(uDark, when)*step(.5, fract(uT*3.1 + r2*9.))*.6;
  if(last > .5){ vC = mix(vC, vec3(1., .80, .52)*2.4, m)*(1. + uLast*1.5)*uGone4[0].x; draw = mix(draw, uR.y*uGone4[0].y, uLast); at = mix(at, uGone4[0].zw, smoothstep(0., 1., uLast)); }
  vCore = draw; q = p*2.6; vec2 s2 = at + p*2.6*draw/uR.y;
  gl_Position = z < .02 || lum(vC) < .002 ? vec4(9.) : vec4(s2.x*2.*uR.y/uR.x, s2.y*2., 0., 1.);
}`,eo=`${m}in vec2 q; flat in vec3 vC; flat in float vCore; out vec4 o;
void main(){ float r = dot(q, q); o = vec4(vC*(exp(-r*1.9) + .10*exp(-r*.55)*step(2., vCore)), 0.); }`,to=`${g}
uniform vec3 uGlobe; uniform float uZoom, uShow, uDark; uniform vec4 uTurn, uSun; uniform sampler2D tLand;
void main(){
  vec3 d = normalize(vec3(SCREEN/${ua}, -1.)), C = vec3(uGlobe.xy, -uGlobe.z);
  float b = dot(d, C), h = dot(C, C) - uZoom*uZoom, D = b*b - h, near = sqrt(max(dot(C, C) - b*b, 0.));
  float px = uGlobe.z/uR.y/${ua}, a = smoothstep(uZoom + px, uZoom - px, near);
  vec3 air = vec3(.16, .30, .62)*exp(-max(near - uZoom, 0.)/(uZoom*.045))*.16*(1. - a);
  vec3 col = vec3(0.);
  if(D > 0.){
    vec3 n = (d*(b - sqrt(D)) - C)/uZoom, g = n;
    g.yz = mat2(uTurn.z, -uTurn.w, uTurn.w, uTurn.z)*g.yz; g.xz = mat2(uTurn.x, -uTurn.y, uTurn.y, uTurn.x)*g.xz;
    float lon = atan(g.x, g.z), lat = asin(clamp(g.y, -1., 1.)), rim = 1. - max(dot(n, normalize(-C)), 0.);
    float land = textureLod(tLand, vec2(lon/6.28318 + .5, .5 - lat/3.14159), 1.).r;
    col = mix(vec3(.0022, .0042, .0100), vec3(.018, .021, .030), land)*(1. - .4*rim) + vec3(.10, .19, .42)*pow(rim, 5.)*.30;
    if(uSun.w > 0.){                       // the day, as far as we can see it from here
      float day = dot(n, uSun.xyz), lit = smoothstep(-.05, .60, day); vec3 cw = g*vec3(2.6, 6.2, 2.6) + 4.; cw += .55*vec3(vn3(cw*1.3), vn3(cw*1.3 + 9.), vn3(cw*1.3 + 21.)); float cloud = smoothstep(.44, .80, fbm3(cw, 7));
      vec3 c = mix(mix(vec3(.018, .060, .17), vec3(.13, .115, .065), land), vec3(.72, .78, .84), cloud);
      col += (c*lit*2.3 + vec3(.16, .36, .95)*pow(rim, 2.6)*smoothstep(-.25, .35, day)*2.2)*uSun.w;
    }
  }
  if(uSun.w > 0.) air += vec3(.18, .42, 1.)*exp(-max(near - uZoom, 0.)/(uZoom*.030))*.55*(1. - a)*uSun.w*smoothstep(-.4, .7, dot(normalize(d*b - C + 1e-5), uSun.xyz));
  o = vec4(col*a + air, a)*uShow; o.rgb *= 1. - .92*uDark;
}`,no=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec3 aA; layout(location=2) in vec3 aB; layout(location=3) in vec2 aS;
uniform vec2 uR; uniform float uT, uZoom, uArcs; uniform vec3 uGlobe; uniform vec4 uTurn; out vec2 q; flat out float vA;
vec3 turn(vec3 v){ v.xz = mat2(uTurn.x, uTurn.y, -uTurn.y, uTurn.x)*v.xz; v.yz = mat2(uTurn.z, uTurn.w, -uTurn.w, uTurn.z)*v.yz; return v; }
void main(){
  float w = acos(clamp(dot(aA, aB), -1., 1.)), s = aS.x; vec3 g = (aA*sin((1. - s)*w) + aB*sin(s*w))/sin(w);
  vec3 n = turn(g), C = vec3(uGlobe.xy, -uGlobe.z), V = C + n*uZoom*(1. + .20*w*s*(1. - s)); float z = -V.z;
  float hide = smoothstep(-.02, .10, dot(n, normalize(-C))), k = fract(uT*.10 + aS.y*7.), run = k*1.5 - .25;
  vA = hide*(.10*smoothstep(0., .02, uArcs*1.3 - aS.y*.3 - s*.8) + 1.1*exp(-pow((s - run)*11., 2.))*uArcs)*step(.01, uArcs);
  float r = uR.y*.0015; r = max(r, .8); q = p*2.; vec2 at = V.xy/z*${ua} + p*2.*r/uR.y;
  gl_Position = vA < .004 ? vec4(9.) : vec4(at.x*2.*uR.y/uR.x, at.y*2., 0., 1.);
}`,ro=`${m}in vec2 q; flat in float vA; out vec4 o; void main(){ o = vec4(vec3(1., .78, .50)*vA*exp(-dot(q, q)*1.6), 0.); }`,io=(e,t)=>{let n=e*Math.PI/180,r=t*Math.PI/180;return[Math.cos(r)*Math.sin(n),Math.sin(r),Math.cos(r)*Math.cos(n)]},ao=l([-.6,4.6],[.15,2.5],[.55,1.35],[1.05,.28],[1.5,.1]),oo={id:`cluster`,z:3,from:-.58,to:3.3,images:[`land`],data:[`cluster`,`lights`],create(e,t,n,r){let{gl:a}=e,c=r.cluster,l=r.lights,d=l.length/3,f=u(5),p=new Float32Array(d*4),m=new Float32Array(d*4),_=new Float32Array(d*4),v=()=>{for(;;){let e=f()*2-1;if(f()<1-e*e)return e/Math.sqrt(1-e*e)}};for(let e=0;e<d;e++){let t,n,r,i,a=(e-1)*6,o=e>0&&e<=c.length/6?Math.hypot(c[a],c[a+1])/16e3:9;if(o<.5&&f()>V(o,.24,.5)**1.3)[t,n,r]=[c[a]/16e3,c[a+1]/16e3,c[a+2]/16e3],i=[c[a+3]/16e3,c[a+4]/16e3,c[a+5]/16e3];else{let e=.13/Math.sqrt((f()*.93+.001)**(-2/3)-1+.02),a=f()*s,o=Math.min(e,1.6)*Math.sqrt(1-(f()*2-1)**2);[t,n]=[o*Math.cos(a),o*Math.sin(a)],r=.08+.28*f()**3;let c=f();i=c<.6?[1,.88,.74]:c<.85?[1,.72,.48]:[.72,.84,1]}let u=v()*Math.sqrt(.0196+t*t+n*n)*.8;p.set([t,n,h(u,-1.6,1.6),r],e*4),m.set([...i,f()],e*4),_.set([...io(l[e*3]/180,l[e*3+1]/180),e?l[e*3+2]/16e3:-1],e*4)}let b=e.instances([[1,4,p],[2,4,m],[3,4,_]],d),x=[],S=[],C=[],w=[[77.59,12.97],[-73.9,40.7],[2.35,48.86],[139.7,35.7],[55.3,25.2],[-118.2,34],[103.8,1.35],[-.1,51.5],[151.2,-33.9],[-46.6,-23.5],[28,-26.2],[72.9,19.1],[100.5,13.75],[37.6,55.75],[-99.1,19.4],[31.2,30]];for(let e=0;e<18;e++){let t=w[e%w.length],n=w[(e*5+3)%w.length];if(t!==n)for(let r=0;r<72;r++)x.push(...io(...t)),S.push(...io(...n)),C.push(r/71,e/18)}let T=e.instances([[1,3,new Float32Array(x)],[2,3,new Float32Array(S)],[3,2,new Float32Array(C)]],C.length/2),E=e.program(eo,da,`cluster`),D=e.program(to,void 0,`globe`),O=e.program(ro,no,`arcs`),k=e.program(`${g}uniform float uA; void main(){ o = vec4(0., 0., 0., uA); }`,void 0,`dim`);return{ready:()=>E.ready()&&D.ready()&&O.ready()&&k.ready(),globe(n,{at:r,radius:i,turn:a,show:o,sun:s=[0,0,1,0],lamps:c=1,dark:l=0,last:u=0,bulb:f=[1,.0085,0,0]}){let p={...n.common,uGlobe:[r[0],r[1],2.9],uZoom:i,uTurn:[Math.cos(a[0]),Math.sin(-a[0]),Math.cos(a[1]),Math.sin(a[1])]};D.use({...p,uShow:o,uDark:0,uSun:s},{tLand:t.land}),e.fill(),c<=0||(e.blend(`add`),E.use({...p,uFar:9,uMorph:1,uDark:l,uLast:u,uDim:c,uTurnStars:0,uGone4:new Float32Array(f)}),b.draw(d),e.blend(`over`))},draw(r,s){let c=sa(r+M.cluster-M.deepfield,s.aspect),l=r<.2,u=X(V(r,-.58,-.42));if(l){let[t,n]=s.R;a.enable(a.SCISSOR_TEST),a.scissor(Math.round(t/2+(c.x-c.w)*n),Math.round(n/2+(c.y-c.h)*n),Math.max(1,Math.round(c.w*2*n)),Math.max(1,Math.round(c.h*2*n))),k.use({uA:u}),e.fill()}let f=V(r,.92,1.72),p=i(V(r,2.05,2.72)),m=o(1,3.4,i(V(r,2.28,2.95))),g=h((s.aspect-.9)/.6),_=y(0,.62,g)*(1-p),v=y(.42,0,g)*(1-p),x=y(.74,.92,g),S=[_,v,2.9],C=y(-(77.59-62+s.time*1.6*(1-p)),-77.59,p)*(Math.PI/180)-s.ptr[0]*.12*(1-p),w=y(14,12.97,p)*(Math.PI/180)-s.ptr[1]*.08*(1-p),A=[Math.cos(C),Math.sin(-C),Math.cos(w),Math.sin(w)],ee=V(r,2.1,2.8),j=X(V(r,2.62,2.98)),N=so(r,s.time),te=X(V(r,1.2,1.7))*(1-X(V(r,2.55,2.9))),P={...s.common,uGlobe:S,uZoom:x*m,uTurn:A};if(D.use({...P,uShow:te,uDark:ee,uSun:[0,0,1,0]},{tLand:t.land}),e.fill(),e.blend(`add`),r<3.02){let e=X(V(r,1.55,1.95))*(1-X(V(r,2.05,2.3)));e>0&&(O.use({...P,uArcs:e}),T.draw())}E.use({...P,uFar:ao(r),uMorph:f,uDark:ee,uLast:j,uDim:u*y(.35,1,X(V(c.k,0,.45))),uTurnStars:.35*(r+.6)+s.time*.012+s.ptr[0]*.05,uGone4:new Float32Array([N*(1-X(V(r,3.05,3.3))),.0085,0,0])}),b.draw(r>2.85?1:d),e.blend(`over`),a.disable(a.SCISSOR_TEST),l&&n.frame.draw(s,{...c,ink:[.95,.9,.82],fade:u*(1-X(V(c.k,.8,1)))})}}}},so=(e,t)=>{let n=c(e,2.62,2.8);return y(1,.22+.78*X(.5+.5*y(Math.cos(t*3.2),Math.cos(t*7.5),c(e,2.8,3.15))),n)},co=`${g}
uniform vec2 uAt, uShake; uniform float uS, uEdge, uHeart, uBurst, uNoise, uCalm, uNS, uSweep, uSweepOn, uFrom, uDim, uFlash; uniform vec3 uM, uSpin;
uniform sampler2D tCrab, tHeart;
const vec2 P0 = vec2(.5225, .507), P1 = vec2(.637, .481); const float H1 = 1.023;
vec3 crab(vec2 d, float s){ vec2 k = P0 + vec2(d.x, -d.y)*s; vec2 e = smoothstep(vec2(0.), vec2(.02), k)*smoothstep(vec2(1.), vec2(.98), k); return lin(texture(tCrab, k).rgb)*e.x*e.y; }
vec3 heart(vec2 d, float s){ vec2 k = P1 + vec2(d.x/H1, -d.y)*s; return lin(textureLod(tHeart, 1. - abs(1. - abs(k)), log2(max(s*2002./uR.y, 1.))).rgb); }
void main(){
  vec2 u = SCREEN + uShake, d = u - uAt; float r = length(d); vec2 dir = d/max(r, 1e-4);
  vec3 col = vec3(0.);
  float th = atan(d.y, d.x);
  /* the wreck, in layers at different distances */
  if(uBurst > 0.){
    float wob = uBurst < 1. ? (fbm(dir*2.6 + 4.) - .5)*.5 + (fbm(dir*9.) - .5)*.18 : 0.;
    vec2 e = d*(1. + wob*(1. - uBurst));
    vec3 far = crab(e, uS*1.42)*.40, mid = crab(e, uS), front = crab(vec2(-e.y, e.x)*.98, uS*.52);
    float ml = lum(mid); front = max(front - .10, 0.)*vec3(1.15, .92, .75);
    vec3 wreck = (far + mid*(.80 + .8*ml) + front*(.35 + 1.0*smoothstep(.9, .3, uS)))*mix(1., .60, smoothstep(.9, .35, uS)); wreck = mix(vec3(lum(wreck)), wreck, 1.18);
    vec3 h = heart(d, uS/.275)*mix(.95, .62, uCalm); h = mix(vec3(lum(h)), h, 1.3); h *= mix(1., .35 + 1.5*lum(h), uCalm);
    col = mix(wreck, h, uHeart);
    // the shell of the blast: thin, torn, still hot
    if(uBurst < 1.){
      float torn = smoothstep(.30, .75, fbm(vec2(th*3.2, 2.) + dir*3. + r*5.)), hot = (1. - uBurst)*(1. - uBurst);
      col += (vec3(.60, .80, 1.)*exp(-pow((r*(1. + wob*(1. - uBurst)) - uEdge)/(.004 + .012*uBurst), 2.))*(.25 + torn)*1.5 + vec3(1., .60, .34)*exp(-max(uEdge - r, 0.)/(.02 + .16*uBurst))*step(r, uEdge*1.05)*torn*.55)*hot;
      col += vec3(1., .86, .68)*exp(-r*r/(.0009 + .010*uBurst))*2.2*hot*smoothstep(0., .10, uBurst);
    }
  }
  col *= uDim;
  /* noise: static, debris, and a few pieces loud enough to be mistaken for a message */
  if(uNoise > 0.){
    float tick = floor(uT*20.); vec2 cell = floor(gl_FragCoord.xy/max(1., uR.y/620.));
    float a = h31(vec3(cell, tick)), b = h31(vec3(cell + 71., tick));
    col += vec3(.80, .88, 1.)*step(1. - .042*uNoise, a)*b*b*1.35*uNoise;
    float lanes = 150., ln = floor((th/6.28318 + .5)*lanes), l1 = h11(ln + 3.), run = fract(l1*7. + uT*(.10 + .28*l1) - log(max(r, .02))*.32);
    float lane = smoothstep(.5, .0, abs(fract((th/6.28318 + .5)*lanes) - .5)*r*3.2/(.25 + r));
    col += mix(vec3(1., .55, .28), vec3(.6, .8, 1.), step(.55, l1))*lane*smoothstep(.055, 0., run)*smoothstep(.02, .3, r)*(.25 + r)*1.7*step(.42, h11(ln + 40.))*uNoise;
    for(int i = 0; i < 7; i++){ float f = float(i), k = floor(uT*(1.2 + .25*f) + f*.37); vec2 c = (h22(vec2(f*3.1, k)) - .5)*vec2(uR.x/uR.y, 1.);
      float q = length((u - c)*vec2(1., 1.6)); col += vec3(1., .82, .62)*exp(-q*q/(.00004 + .0004*h11(f + k)))*1.4*uNoise*smoothstep(0., .25, fract(uT*(1.2 + .25*f) + f*.37))*smoothstep(1., .5, fract(uT*(1.2 + .25*f) + f*.37)); }
  }
  /* the sweep: the picture fades behind the beam, and there is no edge where the beam began */
  float keep = 1.;
  if(uSweepOn > 0.){
    float rel = mod(th - uFrom, 3.14159), soft = .035 + .012/max(r, .03), f = mix(-soft, 3.14159 + soft, uSweep);
    float start = smoothstep(f - .6, f + soft, 0.);   // both sides of the line where it began fade together
    keep = smoothstep(f - .6, f + soft, rel)*mix(1., start, smoothstep(1.9, 3.14159, rel))*(1. - smoothstep(.75, 1., uSweep));
  }
  col *= keep;
  /* the neutron star */
  if(uNS > .002){
    float R = .034*uNS; vec2 x = d/R; float rr = length(x);
    vec3 m = uM; if(uSweepOn > 0.){ float ph = uFrom + 3.14159*uSweep; m = normalize(mix(uM, -vec3(cos(ph), sin(ph), 0.), smoothstep(0., .5, uSweepOn))); }   // its beam has two ends: the nearer one leads
    float f = length(m.xy); vec2 a = m.xy/max(f, 1e-3); float al = dot(x, a), pe = a.x*x.y - a.y*x.x;
    float strong = 1. + 1.6*uSweepOn, reach = mix(13., 70., uSweepOn);
    for(int i = 0; i < 2; i++){ float s = i == 0 ? al : -al; if(s > 0.){
      float far = s/max(f, .16), w = .30 + .080*far; float I = .55/(1. + pow(pe/w, 4.)*2.)*exp(-pow(pe/(w*1.9), 2.))*exp(-far/reach)/(w*max(f, .3))*smoothstep(.6, 2.2, rr);
      col += (vec3(.50, .72, 1.)*I*.95 + vec3(.9, .95, 1.)*exp(-pow(pe/(w*.35), 2.))*exp(-far/reach)*.35*smoothstep(.5, 1.6, rr)/(w*max(f, .3)))*strong*(.90 + .20*vn(vec2(far*.35 - uT*4., pe/w*2. + 9.*float(i)))); } }
    // its wind: rings of light drifting outwards around the equator
    vec2 eq = vec2(dot(x, normalize(vec2(uSpin.y, -uSpin.x))), dot(x, normalize(uSpin.xy))); float el = length(eq*vec2(1., 1./max(abs(uSpin.z), .2)));
    float rings = pow(.5 + .5*sin(el*1.05 - uT*1.3), 5.)*exp(-pow((el - 8.5)/5.2, 2.))*smoothstep(2.2, 4.5, el);
    col += vec3(.34, .42, 1.)*rings*.20*(1. - uSweepOn)*(.6 + .6*vn(vec2(th*3., el*.7)));
    float ball = smoothstep(1. + 1.2/(R*uR.y), 1. - 1.2/(R*uR.y), rr);
    if(rr < 1.){ vec3 n = vec3(x, sqrt(max(1. - rr*rr, 0.))); float cap = max(abs(dot(n, m)), 0.); float mu = n.z;
      vec3 q = n - m*dot(n, m); float skin = fbm3(vec3(q*3.2 + m*2.), 4);
      vec3 s = mix(vec3(.10, .20, .52), vec3(.62, .82, 1.15), smoothstep(.25, .75, skin))*(.55 + 1.2*mu) + vec3(1.25, 1.35, 1.5)*pow(cap, 9.)*5.; col = mix(col, s*1.35, ball*min(uNS, 1.)); }
    col += vec3(.45, .66, 1.)*(.55/(rr*rr + 1.4) + .12*exp(-rr*.20))*(.75 + uFlash*1.6)*smoothstep(0., 1., uNS);
  }
  o = vec4(max(col, 0.), uBurst > 0. ? keep*mix(smoothstep(0., .2, uBurst), 1., step(1., uBurst)) : 0.);
}`,lo=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec3 aL;
uniform vec2 uR, uAt; uniform vec3 uAxis, uSide, uUp; uniform float uSize, uShow, uT; out vec2 q; flat out float vA;
void main(){
  float th = aL.x, r = aL.y*sin(th)*sin(th); vec3 v = (uAxis*cos(th) + (uSide*cos(aL.z) + uUp*sin(aL.z))*sin(th))*r;
  float behind = step(length(v.xy), 1.)*step(v.z, 0.); float run = fract(uT*.22 + aL.z*3.7 + aL.y*.13);
  vA = uShow*(1. - behind)*smoothstep(1.02, 1.25, r)*(.30 + 1.9*exp(-pow((th/3.14159 - run*1.3 + .15)*9., 2.)))*mix(.35, 1., smoothstep(-6., 5., v.z))*exp(-aL.y*.040);
  float w = max(uR.y*.0012, .85); q = p*2.; vec2 s = uAt + v.xy*uSize + p*2.*w/uR.y; gl_Position = vA < .003 ? vec4(9.) : vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.);
}`,uo=`${m}in vec2 q; flat in float vA; out vec4 o; void main(){ o = vec4(vec3(.50, .70, 1.)*vA*exp(-dot(q, q)*1.5), 0.); }`,es=d.norm([-.34,.86,.38]),ts=d.norm(d.cross(es,[0,0,1])),ns=d.cross(ts,es),rs=.92,is=l([-.1,.004],[.02,.06],[.2,.3],[.42,.62],[.7,.8]),as=l([.42,0],[.75,-.16],[1.12,-1.1],[1.7,-1.62],[2.9,-1.8]),os=e=>{let t=e*2.5,n=es[2]*Math.cos(rs)+(ts[2]*Math.cos(t)+ns[2]*Math.sin(t))*Math.sin(rs);return(Math.max(Math.abs(n)-.55,0)/.45)**3},ss={id:`pulsar`,z:5,from:-.12,to:3.05,images:[`crab`,`crab-heart`],create(e,t,{walker:n,ledge:r}){let a=e.program(co,void 0,`pulsar`),o=e.program(uo,lo,`field`),l=[];for(let[e,t]of[[3.2,8],[5.4,9],[9,10],[15,8]])for(let n=0;n<t;n++){let r=Math.round(46+e*14);for(let i=1;i<r;i++)l.push(i/r*Math.PI,e,n/t*s)}let u=e.instances([[1,3,new Float32Array(l)]],l.length/3);return{ready:()=>a.ready()&&o.ready(),draw(s,l){let f=c(s,.2,.55)*(1-X(V(s,1.12,1.62))),p=X(V(s,1.2,1.75)),m=i(V(s,2.42,3)),g=X(V(s,2.25,2.5)),_=h((l.aspect-.9)/.6),v=l.time*2.5,b=d.add(d.mul(ts,Math.cos(v)),d.mul(ns,Math.sin(v))),x=d.add(d.mul(es,Math.cos(rs)),d.mul(b,Math.sin(rs))),S=(Math.max(Math.abs(x[2])-.55,0)/.45)**3,C=l.still?0:f*.007,w=(e,t)=>Math.sin(l.time*e)*Math.sin(l.time*t),T=[y(0,.3*_,X(V(s,1.1,1.75)))*(1-0*m),y(0,y(.2,.03,_),X(V(s,.2,1.2)))];a.use({...l.common,uAt:T,uShake:[C*(w(23,31)+.5*w(47,9))-l.ptr[0]*.006,C*(w(29,19)+.5*w(41,13))-l.ptr[1]*.004],uS:.5/is(s)*Math.exp(as(s)),uEdge:is(s),uHeart:X(V(s,1.1,1.36)),uBurst:h(V(s,-.1,.5)),uNoise:f,uCalm:p,uDim:y(y(1,.56,X(V(s,.35,.95))),.44,p),uNS:X(V(s,.95,1.6))*(1-.65*X(V(s,2.7,3)))*(1-X(V(s,2.96,3.05))),uFlash:S*(1-g),uM:x,uFrom:-2.35,uSpin:es,uSweep:m,uSweepOn:g},{tCrab:t.crab,tHeart:t[`crab-heart`]}),e.fill();let E=X(V(s,1.35,1.85))*(1-X(V(s,2.25,2.45)));if(E>0){let t=d.norm(d.cross(x,[.2,.1,.97]));e.blend(`add`),o.use({uR:l.R,uAt:T,uT:l.time,uAxis:x,uSide:t,uUp:d.cross(x,t),uSize:.034,uShow:E}),u.draw(),e.blend(`over`)}let D=X(V(s,1,1.5)),O=c(s,.15,.5),k=-.355-.35*D-.22*(1-O),A=-.24*_;r.draw(l,{top:k,at:A,rim:[.34,.3,.3],fade:O}),n.draw(l,{feet:[A,k-.003],size:.13,pose:at({time:l.still?0:l.time,k:1}),yaw:-1.12,rim:[1.7,1.55,1.45],rimDir:[.7,1,.8],key:[.5,.5,.6],keyDir:[.9,.5,.6],amb:[.02,.018,.02],fade:O*(1-D)})}}}},cs=1.25,ls=16,us=[1.75,2.62,3.62,4.75,6.15],ds=[.24,.33,.38,.52,.44],ec=[.24,.17,.125,.088,.066],tc=[2.27,.09,1.83,.39,4.7],nc=us.map(e=>e*cs/ls),rc=[`Outreach`,`Ad Strategist`,`AEO Mapper`,`Brand Identity Governor`,`Risk Guardrail`],ic=`${g}
uniform vec3 uEye, uRight, uUp, uFwd; uniform vec4 uW4[5]; uniform vec2 uOff; uniform float uOrb[5];
uniform float uStar, uLines, uBright, uLimit, uTouch, uFit;
const float RS = .62;
// x: how far away the ball is along this ray. y: how much of the pixel it covers, so that its edge is smooth.
vec2 ball(vec3 ro, vec3 rd, vec3 c, float r, float px){ vec3 q = ro - c; float b = -dot(q, rd), d = length(q + rd*b), wide = px*b;
  return b < 0. || r <= 0. || d > r + .5*wide ? vec2(1e5, 0.) : vec2(b - sqrt(max(r*r - d*d, 0.)), clamp((r - d)/wide + .5, 0., 1.)); }
vec3 surface(int i, vec3 n){
  if(i == 0){ float h = fbm3(n*2.6 + 4., 5), cl = fbm3(n*vec3(3., 5.5, 3.) + vec3(uT*.02, 2., 0.), 4);        // seas and weather: it goes out and meets people
    vec3 c = mix(vec3(.012, .075, .13), vec3(.05, .20, .23), smoothstep(.35, .52, h)); c = mix(c, vec3(.17, .16, .08), smoothstep(.52, .56, h)); return mix(c, vec3(.80), smoothstep(.50, .72, cl)*.85); }
  if(i == 1){ float w = fbm3(n*vec3(2., 7., 2.) + 3., 4), y = n.y*8.5 + w*2.1;                                      // bands of moving cloud
    vec3 c = mix(vec3(.62, .40, .22), vec3(.86, .74, .55), .5 + .5*sin(y*1.3)); c = mix(c, vec3(.42, .16, .08), smoothstep(.45, 1., sin(y*2.7 + 1.))*.65); return c*(.78 + .44*fbm3(n*vec3(5., 26., 5.) + vec3(uT*.02, 0., 0.), 3)); }
  if(i == 2){ float h = fbm3(n*3.2 + 11., 6), r = abs(fbm3(n*2.3 + 20., 4) - .47);                                  // dry, with long marked routes
    vec3 c = mix(vec3(.23, .11, .055), vec3(.60, .36, .20), h); return c*mix(.35, 1., smoothstep(.0, .035, r))*(.8 + .5*fbm3(n*17., 3)); }
  if(i == 3){ float h = fbm3(n*vec3(1.7, 2.6, 1.7) + 30., 5), s = fbm3(n*vec3(4., 14., 4.) + h*3., 4);              // calm and consistent
    return mix(vec3(.10, .115, .30), vec3(.50, .47, .72), smoothstep(.25, .75, h*.6 + s*.5)); }
  float h = fbm3(n*4. + 50., 5); return mix(vec3(.028, .030, .036), vec3(.13, .125, .125), h)*(.8 + .5*fbm3(n*20., 3));  // dark rock behind its ring
}
// The light of one body, 5 being the star, where a ray meets it.
vec3 body(int id, vec3 p, vec3 rd){
  if(id == 5){
    vec3 n = normalize(p); float mu = max(dot(n, -rd), 0.), g = fbm3(n*7. + vec3(0., uT*.05, uT*.03), 5), k = fbm3(n*22. - uT*.08, 3);
    vec3 c = mix(vec3(1., .22, .03), vec3(1., .70, .32), smoothstep(.26, .74, g*.7 + k*.35)); c *= (.45 + .75*mu)*(1.15 - .55*smoothstep(.62, .74, fbm3(n*3. + 9., 3)));
    return c*4.6*uStar;
  }
  vec4 w = uW4[id]; vec3 n = normalize(p - w.xyz), L = normalize(-w.xyz); float a = uT*(.05 + .02*float(id)) + float(id); mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
  vec3 q = n; q.xz = R*q.xz; vec3 al = surface(id, q);
  float d = dot(n, L), day = smoothstep(-.10, .55, d)*max(d*.75 + .30, 0.), rim = pow(1. - max(dot(n, -rd), 0.), 3.);
  vec3 air = id == 0 ? vec3(.25, .60, 1.) : id == 1 ? vec3(1., .72, .42) : id == 2 ? vec3(1., .52, .30) : id == 3 ? vec3(.55, .52, 1.) : vec3(.35, .37, .42);
  return al*day*vec3(1., .82, .62)*2.1*uStar + air*rim*(smoothstep(-.25, .5, d)*.75*uStar + .010) + al*.010;
}
void main(){
  vec2 u = SCREEN/uFit - uOff; vec3 rd = normalize(uFwd + (uRight*u.x + uUp*u.y)/${cs}); vec3 ro = uEye;
  float px = 1./(uR.y*uFit*${cs}); vec3 col = vec3(0.);
  // the nearest body, and the next one behind it, which shows past its edge
  vec2 hit = vec2(1e5, 0.), next = hit; int id = -1, id2 = -1;
  for(int i = 0; i < 6; i++){
    vec2 h = i == 5 ? ball(ro, rd, vec3(0.), RS, px) : ball(ro, rd, uW4[i].xyz, uW4[i].w, px); if(h.y <= 0.) continue;
    if(h.x < hit.x){ next = hit; id2 = id; hit = h; id = i; } else if(h.x < next.x){ next = h; id2 = i; }
  }
  float tHit = hit.x, past = 1. - hit.y, solid = 0.;     // past: how much of the pixel still sees behind it
  if(id2 >= 0 && past > 0.){ col = body(id2, ro + rd*next.x, rd)*next.y; solid = next.y*(id2 == 5 ? smoothstep(0., .2, uStar) : 1.); }
  if(id >= 0){ float k = hit.y*(id == 5 ? smoothstep(0., .2, uStar) : 1.); col = col*past + body(id, ro + rd*tHit, rd)*hit.y; solid = k + solid*(1. - k); }
  // the outermost world keeps a ring: a guard rail, always there
  {
    vec4 w = uW4[4]; vec3 N = normalize(vec3(.32, 1., .18)); float k = dot(w.xyz - ro, N)/dot(rd, N); vec3 p = ro + rd*k - w.xyz; float r = length(p)/w.w;
    if(k > 0. && r > 1.38 && r < 2.35){ float b = .35 + .65*vn(vec2(r*34., 2.)), gap = smoothstep(.0, .03, abs(r - 1.92)), soft = 1.5*px*k + .02*w.w;
      float sh = 1. - .88*smoothstep(soft, -soft, length(cross(p, normalize(-w.xyz))) - w.w)*step(0., dot(p, w.xyz));
      float a = b*gap*smoothstep(1.38, 1.46, r)*smoothstep(2.35, 2.2, r)*.72*(k < tHit ? 1. : past); col = mix(col, vec3(.95, .86, .72)*.62*sh*uStar + .004, a); }
  }
  // the orbits: a faint line, brighter where a world has just been, and clear of the world itself
  float kp = -ro.y/rd.y; vec3 p = ro + rd*kp; float r = length(p.xz);
  if(kp > 0. && r < 9.){
    // how far one pixel reaches across the line, so that it is equally thin all the way round
    float an = atan(p.z, p.x), wpx = kp*px*length(vec2(dot(p.xz, (uRight - rd*uRight.y/rd.y).xz), dot(p.xz, (uUp - rd*uUp.y/rd.y).xz)))/r;
    for(int i = 0; i < 5; i++){
      float R = uOrb[i], bulge = i == 2 ? uLimit : 0.; float aw = atan(uW4[i].z, uW4[i].x), da = mod(aw - an, 6.28318);
      float line = smoothstep(1.35, .25, abs(r - R - bulge*exp(-pow(sin((an - aw)*.5)*2.6, 2.)))/wpx), front = kp < tHit ? 1. : past;
      float body = i == 4 ? 2.4 : 1.1; line *= smoothstep(body, body + .7, length(p - uW4[i].xyz)/max(uW4[i].w, 1e-4));
      col += vec3(.46, .50, .60)*line*(.16 + .95*exp(-da*1.15))*uLines*front;
      if(i == 2){ float g = R + .62; float lim = smoothstep(2.4, .3, abs(r - g)/wpx)*exp(-pow(sin((an - aw)*.5)*3.4, 2.)); col += vec3(1., .74, .40)*lim*uTouch*1.5*front; }
    }
  }
  // light around the star
  float b = length(cross(ro, rd)), seen = id == 5 ? 1. - .65*hit.y : tHit > length(ro) ? 1. : past;
  col += (vec3(1., .46, .15)*.085/(pow(max(b - RS*.9, .02)*2.1, 1.7) + .07) + vec3(1., .58, .28)*exp(-b*.9)*.030)*uStar*step(0., dot(-ro, rd))*seen;
  o = vec4(max(col*uBright, 0.), solid*min(uBright, 1.));
}`,ac=l([.2,89.9],[.5,62],[.95,24],[1.35,15],[2.1,17],[2.9,20]),oc=10.4,sc=l([.2,ls],[.6,14.2],[1.1,11.2],[1.6,oc],[2.15,10.8],[2.95,13]),cc={id:`worlds`,z:6,from:-.18,to:2.98,images:[],create(e){let t=e.program(ic,void 0,`worlds`),n=0,r=0,a=[],o={ready:t.ready,labels:[],free(e,t,n,r,i){let o=1;return a.forEach(([a,s,c,l],u)=>{if(u===e)return;let d=Math.hypot(Math.max(Math.abs(a-t)-r,0)/c,Math.max(Math.abs(s-n)-i,0)/l);o=Math.min(o,V(d,1,1+.014/l))}),o},draw(s,l){let u=X(V(s,.35,1)),d=u*(1-X(V(s,2.1,2.6))),m=l.aspect<1.2,g=h(m?(l.aspect-.46)/.7:(l.aspect-1.2)/.4),_=(90-(90-ac(s))*(m?y(.53,.8,g):1))*Math.PI/180,v=1.15+.3*s+l.ptr[0]*.05,b=sc(s),x=m?b*y((l.aspect<1?.62:1)/ls,y(.42,.68,g)/oc,u):y(1,l.low?.87:y(.82,1,g),u),S=m?[0,.2*d/x]:[(l.low?.36:y(.1,.2,g))*d,y(-.13,-.05,g)*d],C=[Math.cos(v)*Math.cos(_)*b,Math.sin(_+l.ptr[1]*.02)*b,Math.sin(v)*Math.cos(_)*b];(l.time-r>.5||l.time<r)&&(n=0),n+=l.dt,r=l.time;let w=n*.18+s*3.2,T=Math.sin(Math.PI*i(V(s,1.12,1.95))),E=us.map((e,t)=>{let n=tc[t]-w*ec[t]*2.2,r=e+(t===2?.52*T:0);return[Math.cos(n)*r,0,Math.sin(n)*r]}),D=X(V(s,-.02,.5)),O=f(C,[0,0,0]),k=X(V(s,-.05,.4))*(1-X(V(s,2.2,2.62)));t.use({...l.common,uEye:O.eye,uRight:O.r,uUp:O.u,uFwd:O.f,uOff:S,uFit:x,uW4:new Float32Array(E.flatMap((e,t)=>[...e,ds[t]*D*y(1,1.45,u)])),uOrb:new Float32Array(us),uStar:k,uLines:X(V(s,-.18,0))*(1-X(V(s,2.25,2.7))),uLimit:.52*T,uTouch:X(V(T,.55,1)),uBright:1-X(V(s,2.55,2.8))}),e.fill();let A=Math.min(1+2*Math.sin(_),2.3);a=[...E,[0,0,0]].map((e,t)=>{let[n,r,i]=p(O,e,cs),a=(t<5?ds[t]*1.45:.66)*cs*x/i;return[(n+S[0])*x,(r+S[1])*x,t===4?a*2.35:a,t===4?a*A:a,i]});let ee=1-c(s,2.15,2.35);o.labels=rc.map((e,t)=>{let[n,r,,i,o]=a[t];return{name:e,x:n,y:r+i*(t===4?1:1.12)+.018,z:o,a:c(s,.95+t*.06,1.15+t*.06)*ee}})}};return o}},lc=`${g}
uniform vec2 uC; uniform float uS, uShow, uHover, uSpin, uArc, uOrbit, uGal, uPull; uniform float uRing[5];
uniform sampler2D tGal, tMass, tNear;
const float W = ${(2e3/2233).toFixed(5)};
vec2 fold(vec2 k){ return 1. - abs(1. - abs(k)); }
float mass(vec2 P){ return texture(tMass, fold(vec2(P.x/W, P.y))).r; }
vec3 field(vec2 P, float lod){
  vec2 k = fold(vec2(P.x/W, P.y)); vec3 g = lin(max(textureLod(tGal, k, lod).rgb, 0.));
  float l = max(g.r, max(g.g, g.b)); g *= 1.7 + 5.*smoothstep(.10, .7, l);
  // some nearer galaxies, from Hubble's deep field
  vec2 n = fold((P*1.06 + vec2(.05, .04))*vec2(.872, 1.)); vec3 h = lin(textureLod(tNear, n, lod + .2).rgb); float m = lum(h);
  return g + h*(.55 + 2.2*smoothstep(.2, .9, m));
}
void main(){
  vec2 u = SCREEN; float r = length(u), px = 1./uR.y; vec3 gal = vec3(0.);
  vec2 P0 = uC + vec2(u.x, -u.y)*uS;
  // The bending: every galaxy is moved a little, by something that is not itself bright.
  float e = .012; vec2 grad = vec2(mass(P0 + vec2(e, 0.)) - mass(P0 - vec2(e, 0.)), mass(P0 + vec2(0., e)) - mass(P0 - vec2(0., e)))/(2.*e);
  vec2 bend = grad*.0042*uPull*(1. - smoothstep(.02, .35, uArc));
  if(uArc < .002 && uSpin == 0.) gal = field(P0 - bend, log2(max(uS*2233.*px, 1.)));
  else {
    const int N = 22; float j = h21(gl_FragCoord.xy), arcpx = uArc*r/px/float(N), lod = log2(max(max(uS*2233.*px, 1.), arcpx*.75*uS*2233.*px));
    for(int i = 0; i < N; i++){ float a = uSpin + (float(i) + j)/float(N)*uArc; float c = cos(a), s = sin(a); vec2 v = mat2(c, s, -s, c)*u; gal += field(uC + vec2(v.x, -v.y)*uS - bend, lod); }
    gal *= (1. + 2.6*min(uArc*3., 1.) + uArc*2.2)/float(N);
    // the trails gather into five orbits
    float near = 0.; for(int i = 0; i < 5; i++) near = max(near, exp(-pow((r - uRing[i])/mix(.034, .0010, uOrbit), 2.)));
    gal = mix(gal, (gal*mix(.9, .12, uOrbit) + vec3(.074, .080, .096)*uOrbit)*near, smoothstep(0., .8, uOrbit));
  }
  vec3 col = gal*uGal;
  float M = 0.; vec2 par = uPtr*.012;                                  // the unseen part has depth: four thin sheets of it
  for(int i = 0; i < 4; i++) M += mass(P0 + par*vec2(1., -1.)*(float(i) - 1.5)*.6)*.25;
  float damp = fbm(P0*7. + 2.) - .5, show = max(uShow*1.35 - .18, uHover*exp(-dot(u - uPtr*vec2(uR.x/uR.y, 1.)*.5, u - uPtr*vec2(uR.x/uR.y, 1.)*.5)/.030)*.95);
  float seen = smoothstep(1. - show - .16, 1. - show + .46, pow(M, .55) + damp*.30); seen *= seen;
  vec3 blue = mix(vec3(.006, .040, .16), vec3(.03, .26, .95), smoothstep(.08, .55, M)); blue = mix(blue, vec3(.35, .80, 1.45), smoothstep(.5, 1., M));
    col += blue*(M*1.35 + .012)*seen*(1. - smoothstep(.1, .7, uArc));
  o = vec4(max(col, 0.), 1.);
}`,uc={id:`darkmatter`,z:4,from:-.52,to:2.42,images:[`galaxies`,`mass`,`deepfield`],create(e,t,{walker:n}){let r=e.program(lc,void 0,`darkmatter`),a=0;return{ready:r.ready,draw(o,s){a=h(a+(s.pointing?s.dt*1.4:-s.dt*.5));let l=i(V(o,-.5,2)),u=X(V(o,1.62,2.3)),d=V(o,1.6,2.42)**2*1.5,f=Math.min(y(.4,.56,l),.86/Math.max(s.aspect,.4)),p=s.aspect<1?.62:1;r.use({...s.common,uC:[.45+.01*Math.sin(s.time*.05)+s.ptr[0]*.004,y(.52,.46,l)-s.ptr[1]*.003],uS:f,uShow:X(V(o,.35,1.25)),uHover:a*c(o,-.1,.2),uPull:1,uSpin:d,uArc:V(o,1.66,2.3)**1.6*1.15,uOrbit:X(V(o,2,2.32)),uGal:1-X(V(o,2.3,2.42)),uRing:new Float32Array(nc.map(e=>e*p))},{tGal:t.galaxies,tMass:t.mass,tNear:t.deepfield}),e.fill();let m=h((s.aspect-.9)/.6),g=d*1.1-.35,_=y(.2,y(.36,.44,m),1-u*.4),v=[Math.cos(g)*_*y(.6,1,m),Math.sin(g)*_+y(.2,-.02,m)+.008*Math.sin(s.time*.5)];n.draw(s,{feet:[v[0],v[1]-.09],size:y(.142,.05,u),pose:it({time:s.time,k:c(o,-.1,.5)}),yaw:.5+.12*Math.sin(s.time*.2)+d,tilt:-.16+.05*Math.sin(s.time*.31)+d*1.2,rim:[.9,1.5,2.6],key:[.25,.4,.8],keyDir:[-.4,.8,.6],amb:[.02,.03,.05],fade:1-X(V(o,2,2.2))})}}}},dc=.19,el=`${g}
uniform vec2 uAt; uniform float uS, uStar, uBeat, uDust, uRing, uRingOn, uWide, uFirst; uniform float uEcho[4];
uniform sampler2D tDust, tStars;
const float A = 1.0184;
vec3 pic(sampler2D t, vec2 d, float s){ vec2 k = vec2(.5005, .5007) + vec2(d.x/A, -d.y)*s; vec2 e = smoothstep(vec2(.0), vec2(.03), k)*smoothstep(vec2(1.), vec2(.97), k); return lin(texture(t, k).rgb)*e.x*e.y; }
void main(){
  vec2 u = SCREEN, d = u - uAt; float r = length(d), px = 1./uR.y; vec3 col = vec3(0.);
  if(uDust > 0.){
    // The dust is a shell around the star, so nearer and further parts of it slide apart.
    vec2 p = uPtr*.012; vec3 a = pic(tDust, d + p*.2, uS), b = pic(tDust, d*mat2(.97, -.243, .243, .97)*1.02 - p, uS*.60);
    float la = lum(a), wob = (la*1.1 + .30*(fbm(d*5. + 3.) - .5))*.13;
    vec3 dust = a*1.9 + max(b - .035, 0.)*.75;
    // Light needs time to cross it: each beat is a ring moving outwards, bent by where the dust is.
    float rr = r + wob, glow = 0., lead = 0.;
    for(int i = 0; i < 4; i++){ float e = uEcho[i]; if(e <= 0.) continue; float x = rr - e*.95, fade = smoothstep(0., .08, e)*exp(-e*1.05);
      glow += (exp(-pow(x/.030, 2.)) + .55*exp(-max(-x, 0.)/.20)*step(x, 0.))*fade*2.4; lead += exp(-pow(x/.010, 2.))*fade; }
    col += dust*(.13 + .20*uStar + glow)*uDust*smoothstep(0., .25, uFirst*1.5 - r*.75 + .2);
    col += vec3(.60, .74, 1.)*lead*(.010 + dust*.9)*uDust;
    vec3 st = pic(tStars, d + p*.5, uS*.98); float sl = max(st.r, max(st.g, st.b)); col += st*(1.2 + 3.*smoothstep(.3, .9, sl))*uDust*smoothstep(.0, .5, uFirst);
  }
  // The star itself: a small hard light with the four spikes a mirror telescope gives it.
  if(uStar > 0.){
    float s = uStar, w = .0105 + .0060*s; vec3 warm = vec3(1., .90, .72);
    col += warm*s*(9.*exp(-r*r/(w*w)) + .55*exp(-r/.030) + .10*exp(-r/.13) + .0016/(r*r + .0022));
    vec2 q = abs(d); float sp = exp(-q.y/(.0011 + px))*exp(-q.x/(.11 + .13*s)) + exp(-q.x/(.0011 + px))*exp(-q.y/(.11 + .13*s)); col += vec3(1., .74, .56)*sp*s*1.5;
  }
  // The last ring of light, when the star has gone dark.
  if(uRingOn > 0.){
    float n = .55 + .9*fbm(d/max(r, 1e-3)*1.9 + vec2(uT*.05, 4.)); float x = r - uRing;
    col += (vec3(1., .80, .58)*exp(-pow(x/(.0035 + .012*(1. - uRingOn)), 2.))*1.5 + vec3(1., .55, .30)*exp(-abs(x)/.022)*.16)*n*uRingOn;
  }
  o = vec4(max(col, 0.), 0.);
}`,tl=ln(R).u,nl=l([-.55,1.9],[.1,1.12],[.9,.86],[1.8,.78],[2.35,.95]),rl={id:`puppis`,z:8,from:-.6,to:2.75,images:[`puppis-dust`,`puppis-stars`],create(e,t,{walker:n,ledge:r}){let a=e.program(el,void 0,`puppis`),o=0;return{ready:a.ready,draw(s,l){o+=l.dt;let u=h((l.aspect-.9)/.6),d=o/9%1,f=l.still?.8:d<.24?X(d/.24):1-X((d-.24)/.76),p=i(V(s,-.18,.4)),m=i(V(s,1.78,2.3)),g=(.16+.84*y(1,f,X(V(s,.4,.8))))*p*(1-m)+.05*c(s,-.55,-.2)*(1-p),_=[0,1,2].map(e=>(d-.14+e)*.62).map(e=>s>.35?e*X(V(s,.35,.8)):0),v=V(s,-.05,.75);_.push(v>0&&v<1?v*1.4:0);let b=i(V(s,y(-.12,.2,u),y(.44,.9,u))),x=i(V(s,1.8,2.28)),S=[y(.26*u*b,.0325,x),y(y(.17,.045,u)*b,.2565,x)],C=X(V(s,1.86,2.22))*(1-X(V(s,2.36,2.62)));a.use({...l.common,uAt:S,uS:nl(s)*(l.aspect<1?1.35:1),uStar:g,uDust:c(s,-.58,-.1)*(1-X(V(s,1.95,2.45))),uFirst:X(v),uEcho:new Float32Array(_.map(e=>e*(1-.6*m))),uRing:y(.55,dc,x),uRingOn:C},{tDust:t[`puppis-dust`],tStars:t[`puppis-stars`]}),e.fill();let w=X(V(s,.25,.75)),T=X(V(s,2.42,2.68)),E=y(-.365-.2*(1-w),tl.uGround,x),D=.12+g,O=.06*u*(1-x);r.draw(l,{top:E,at:O,like:x,rim:[.42*D,.34*D,.28*D],fade:w*(1-T)});let k=X(V(s,1.66,1.98));n.draw(l,{feet:[O,E-y(.004,6e-4,x)],size:y(.13,tl.uFigS,x),pose:ot(q({time:l.time,head:.3}),K({time:l.time,head:y(.2,.26,x)}),k),yaw:-.4*u*(1-x),rim:[1.5*D,1.25*D,+D],rimDir:[.5*u*(1-x),1,1],key:[.34*D,.27*D,.21*D],keyDir:[.4,1,.7],amb:[.012,.011,.013],fade:w*(1-T)})}}}},il=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec4 aSeg; layout(location=2) in vec2 aSty; uniform vec2 uR; out float q; flat out float vL;
void main(){ vec2 d = aSeg.zw - aSeg.xy; float L = max(length(d), 1e-6); vec2 n = vec2(-d.y, d.x)/L; float w = max(aSty.x*uR.y, .75)*2.6/uR.y;
  vec2 s = mix(aSeg.xy, aSeg.zw, p.x*.5 + .5) + n*p.y*w; q = p.y*2.6; vL = aSty.y; gl_Position = aSty.y < .002 ? vec4(9.) : vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.); }`,al=`${m}in float q; flat in float vL; uniform vec3 uTint; out vec4 o; void main(){ o = vec4(uTint*vL*exp(-q*q*1.5), 0.); }`,ol=(e,t)=>{let n=e.program(al,il,`ribbon`),r=new Float32Array(t*4),i=new Float32Array(t*2);r.moving=i.moving=!0;let a=e.instances([[1,4,r],[2,2,i]],t);return{ready:n.ready,draw(o,s,c){let l=c(0);for(let e=1;e<=t;e++){let t=c(e);r.set([l[0],l[1],t[0],t[1]],(e-1)*4),i.set([t[2],t[3]],(e-1)*2),l=t}a.update(0,r),a.update(1,i),e.blend(`add`),n.use({uR:o.R,uTint:s}),a.draw(),e.blend(`over`)}}},sl=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec4 aDot; uniform vec2 uR; uniform vec3 uTint; out vec2 q; flat out vec3 vC;
void main(){ float w = max(aDot.z*uR.y, .8); q = p*4.2; vC = uTint*aDot.w; vec2 s = aDot.xy + p*4.2*w/uR.y; gl_Position = aDot.w < .003 ? vec4(9.) : vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.); }`,cl=`${m}in vec2 q; flat in vec3 vC; out vec4 o; void main(){ float r = dot(q, q); o = vec4(vC*(exp(-r*1.8) + .06*exp(-r*.5)), 0.); }`,ll=[{a:.36,e:.71,w:2.5,inc:.5,dir:1,from:.42},{a:.42,e:.74,w:.35,inc:.72,dir:-1,from:.72},{a:.33,e:.68,w:4.6,inc:.3,dir:1,from:1.02}],ul=[.88,.93,1],dl=120,eu=(e,t)=>{let n=e;for(let r=0;r<6;r++)n-=(n-t*Math.sin(n)-e)/(1-t*Math.cos(n));return n},tu=.02,nu=e=>({y:y(.27,.21,e),unit:y(.034,.048,e)}),ru={id:`return`,z:7,from:-.24,to:4.0001,images:[],create(e,t,{hole:n},r,a){let s=e.program(cl,sl,`stars`),u=ol(e,dl),d=new Float32Array(ll.length*4);d.moving=!0;let f=e.instances([[1,4,d]],ll.length),p=l([2.2,.115],[2.5,1.25],[2.78,2.55],[3.1,2.97],[4,2.93]);return{ready:()=>s.ready()&&u.ready()&&n.ready(),draw(t,r){let m=h((r.aspect-.9)/.6),g=V(t,1.5,2.05),_=X(g),v=i(V(t,2.18,2.86)),b=X(V(t,-.22,.12)),x=y(.0325,0,v),S=nu(m),C=i(V(t,3.14,3.5)),w=y(.044,.062,m),T=y(y(.2565,y(.2,.115,m),v),S.y,C),E=1+.05*Math.sin(r.time*7.1)*Math.sin(r.time*3.3),D=e=>a.gap.draw(R,r,{part:e,x,y:T,free:1-X(V(t,.2,.5)),drop:.9*v,dust:X(V(t,tu,.3)),u:{uExpo:y(.1,1,b),uForm:b,uLight:y(1,0,X(V(t,1.42,1.56)))*b+1.9*_*E*(1-v),GOLD:[1,y(.74,.5,_),y(.46,.2,_)],uSkyL:y(1,.34,_)*b,uE:y(.19,.215,v)*y(1,S.unit/w,C)}}),O=t>.3?1-X(V(t,1.5,1.75)):0,k=O>0||g>0;D(k||t<tu?1:0),O>0&&(ll.forEach((e,n)=>{let i=l([e.from-.12,-.94],[e.from+.16,-.2],[e.from+.3,.2],[e.from+.62,.72])(t),[a,o]=[Math.cos(e.w),Math.sin(e.w)],s=c(t,e.from-.1,e.from+.02)*O,f=eu(i*Math.PI,e.e),p=eu((i-.42*X(V(t,e.from-.1,e.from+.35)))*Math.PI,e.e),m=t=>{let n=y(f,p,t/dl)*e.dir,r=e.a*(Math.cos(n)-e.e),i=e.a*Math.sqrt(1-e.e*e.e)*Math.sin(n),c=r*a-i*Math.cos(e.inc)*o,l=r*o+i*Math.cos(e.inc)*a,u=i*Math.sin(e.inc);if(u<0){let e=Math.hypot(c,l)||1e-4,t=Math.min(.11,-u*.55)**2,n=(e+Math.sqrt(e*e+4*t))/2/e;c*=n,l*=n}let d=1-t/dl;return[x+c,T+l,.0013*(.4+.6*d),s*.62*d*d]};u.draw(r,ul,m),d.set([...m(0).slice(0,2),.0062,s*5.5],n*4)}),f.update(0,d),e.blend(`add`),s.use({uR:r.R,uTint:ul}),f.draw(),e.blend(`over`)),g>0&&n.draw(r,{at:[x+r.ptr[0]*.006,T+r.ptr[1]*.004],unit:o(.056,w,v)*y(1,S.unit/w,C)*(1+.03*Math.sin(Math.PI*v)),up:p(t)+r.ptr[1]*.03+.012*Math.sin(r.time*.21),turn:r.ptr[0]*.06,roll:y(-.1,Math.PI+.12,i(V(t,2.3,2.95))),fire:g,glow:1,fade:c(t,1.5,1.64)}),k&&v<1&&D(2)}}}},iu=`${g}
uniform vec2 uBulb, uFeet, uGap; uniform float uUnit, uOn, uPost, uFade, uSpan;
${r}
${un}
const vec3 WARM = vec3(1., .66, .34);
float line(vec2 p, vec2 a, vec2 b){ vec2 d = b - a; return length(p - a - d*clamp(dot(p - a, d)/dot(d, d), 0., 1.)); }
void main(){
  vec2 u = SCREEN; float px = 1./uR.y; ground = uGround; vec2 d = u - uBulb; float q = max(length(d), 1e-4), flick = 1. + .025*sin(uT*7.3)*sin(uT*2.9);
  float on = uOn*flick, x = u.x - uFeet.x, g = crest(x*.9) , v = g - u.y;
  // night: a little blue left near the ground
  vec2 gd = u - uGap; float gq = max(length(gd), 1e-4); vec2 b = uGap + gd/gq*(gq - .0021/gq);
  vec3 s = sky(b, uGap + gd/gq*(gq - .0025/gq))*smoothstep(.028, .040, gq)*smoothstep(-.10, .42, u.y - uGround)*(1. - .97*uOn*exp(-q*q*2.2));
  vec3 col = s*uFade + vec3(.0065, .0125, .031)*exp(-max(-v, 0.)*3.0)*uFade;
  // the light in the air: a cone under the shade, thinning with distance
  float down = dot(d/q, vec2(0., -1.)), cone = smoothstep(.66, .93, down), m = .72 + .56*fbm(vec2(u.x*5. + uT*.05, u.y*6. - uT*.03));
  float reach = 1./(1. + pow(q/(uUnit*1.5), 1.6));
  col += WARM*on*(cone*reach*.060*m + .030*exp(-q/(uUnit*.8)) + .010*exp(-q/(uUnit*2.6)))*uPost;
  if(v > -px){
    float w = sqrt(2.4*max(v, 0.) + 4e-6), fp = px*1.2/w; vec2 P = vec2(x*(1. - .35*w), w); float ee = max(.0035, fp*.5);
    vec3 rl = relief(P, fp, ee); float h = rl.x, hx = rl.y, hw = rl.z;
    // The lamp hangs over the ground, so its light makes a round pool. Seen from here it is a flat one.
    float lx = (u.x - uBulb.x)/uUnit, lw = (w - .16)*2.1/uUnit*.20, H = 3.05, D2 = lx*lx + lw*lw + H*H; vec3 L = normalize(vec3(-lx, -lw, H));
    float pool = pow(H*H/D2, 1.7)*smoothstep(3.6, 1.2, length(vec2(lx, lw)));
    float l = max(dot(normalize(vec3(-hx*.95, -hw*.95, 1.)), L), 0.);
    // the person's own shadow, small because the light is overhead
    vec2 sh = vec2((u.x - uFeet.x)/uUnit - .10, (w - .095)*2.6/uUnit*.20); float shade = 1. - .80*exp(-dot(sh*vec2(2.1, 3.4), sh*vec2(2.1, 3.4)));
    vec3 soil = vec3(.56, .44, .36)*WARM*l*l*l*pool*on*uPost*shade*(.20 + 13.*h)*.34 + vec3(.30, .44, .9)*.0032*uFade*(.4 + h*7.)*exp(-w*2.2);
    col = mix(col, soil, smoothstep(-px, px, v));
  }
  // the lamp itself: a post, a bent neck, a small shade
  if(uPost > 0.){
    vec2 p = d/uUnit; float e = px/uUnit, foot = (uGround - uBulb.y)/uUnit - .075, nx = .62*uSpan;
    vec2 a = p*vec2(uSpan, 1.); float post = line(a, vec2(.62, foot), vec2(.62, .10)) - .030;
    vec2 c = a - vec2(.31, .10); float neck = c.y > 0. ? abs(length(c) - .31) - .022 : 9.;
    float hang = line(a, vec2(0., .085), vec2(0., .11)) - .022, hood = max(abs(a.x) - mix(.155, .045, smoothstep(.0, .10, a.y)), abs(a.y - .05) - .055);
    float body = min(min(post, neck), min(hang, hood)), cov = smoothstep(e, -e, body)*uPost*step(foot, a.y);
    float lit = exp(-max(-a.y, 0.)*.75)*smoothstep(.64, .56, a.x)*step(a.y, .1)*.09 + .004; if(hood < e && a.y < .012) lit = 1.6;
    col = mix(col, WARM*lit*on + vec3(.003, .004, .008)*uFade, cov);
    col += (vec3(1., .86, .66)*5.*smoothstep(.062, .040, length((a - vec2(0., -.012))*vec2(.62, 1.4))))*on*uPost;
  }
  // moths. They are in orbit too.
  for(int i = 0; i < 5; i++){
    float k = float(i), t = uT*(.55 + .16*k) + k*2.4; vec2 r = vec2(.42 + .16*k, .13 + .05*k); float tilt = .35*sin(k*3. + uT*.11);
    vec2 m = vec2(cos(t)*r.x, sin(t)*r.y) + .035*vec2(sin(uT*3.1 + k*5.), cos(uT*3.7 + k*2.)); m = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt))*m - vec2(0., .22);
    float r2 = length(d - m*uUnit)*uR.y; col += WARM*on*uPost*.9*exp(-r2*r2/1.6)*(.5 + .5*sin(uT*31. + k*7.))/(1. + 2.*dot(m, m));
  }
  float solid = max(uFade, 0.); o = vec4(max(col, 0.), solid);
}`,au=e=>{let t=e.program(iu,void 0,`lamp`);return{ready:t.ready,draw(n,r,{gap:i=[9,9],bulb:a,feet:o,unit:s,ground:c,on:l,post:u,fade:d,span:f=1,stars:p=.1}){t.use({...n.common,uGap:i,uBulb:a,uFeet:o,uUnit:s,uOn:l,uPost:u,uFade:d,uSpan:f,uGround:c,uSkyO:[1190,1039],uSkyS:Math.min(1180,2060/n.aspect),uSkyL:p,uExpo:1},{tSky:r}),e.fill()}}},ou=[{id:`home`,f:.085},{id:`cliffs`,f:.185},{id:`deepfield`,f:.29},{id:`cluster`,f:.395},{id:`pulsar`,f:.505},{id:`darkmatter`,f:.612},{id:`worlds`,f:.716},{id:`puppis`,f:.82}],su=.6,cu=560,lu=(e,t=0,n=1)=>{let r=s*e,i=1+t,a=.17*Math.sin(3*r+.7)+.1*Math.sin(7*r+2.1)+.05*Math.sin(13*r+4);return[-(i*Math.cos(r)-su),a*n,i*Math.sqrt(1-su*su)*Math.sin(r)]},uu=`${m}
layout(location=0) in vec2 p; layout(location=1) in vec4 aBead; layout(location=2) in vec2 aSty; uniform vec2 uR; out vec2 q; flat out vec2 vS; flat out float vPx;
void main(){ q = p*1.5; vS = aSty; vPx = 1./(aBead.z*uR.y); vec2 s = aBead.xy + q*aBead.z; gl_Position = aBead.w < .004 ? vec4(9.) : vec4(s.x*2.*uR.y/uR.x, s.y*2., 0., 1.); vS.y = aBead.w; }`,du=`${m}in vec2 q; flat in vec2 vS; flat in float vPx; uniform sampler2D tBeads; out vec4 o;
vec3 lin(vec3 c){ return c*(c*(c*.305306 + .682171) + .0125229); }
void main(){ float r = length(q), a = smoothstep(1. + vPx, 1. - vPx, r); vec2 k = clamp(q*vec2(.5, -.5)*.985 + .5, .004, .996);
  vec3 c = lin(texture(tBeads, vec2((vS.x + k.x)/${ou.length}., k.y)).rgb)*1.25*smoothstep(1.25, .55, r);
  float edge = exp(-pow((r - 1.)/max(vPx*.8, .012), 2.));
  o = vec4((c*a + vec3(1., .90, .76)*(edge*.34 + .05*exp(-max(r - 1., 0.)*9.)*step(1., r)))*vS.y, a*vS.y); }`,ed={w:1500,h:1484,x:891.6,y:771},td=`${g}
uniform sampler2D tDot; uniform vec2 uAt; uniform float uPx, uShow, uSpeck;
void main(){
  vec2 P = (vec2(${ed.x}, ${ed.y}) + (SCREEN - uAt)*vec2(1., -1.)*uPx), k = P/vec2(${ed.w}., ${ed.h}.);
  vec3 a = lin(texture(tDot, clamp(k, .002, .998)).rgb), low = lin(textureLod(tDot, clamp(k, .002, .998), 3.).rgb);
  float near = length(P - vec2(${ed.x}, ${ed.y}));
  a = mix(a, low, .55 + .45*smoothstep(7., 3., near)*(1. - uSpeck));
  vec3 c = a*vec3(.92, .98, 1.10)*.42*(1. - .55*smoothstep(.2, .95, length(SCREEN - uAt)));
  float d = length(SCREEN - uAt)*uR.y; c += vec3(.62, .78, 1.)*uSpeck*(1.9*exp(-d*d/2.6) + .10*exp(-d*.35));
  o = vec4(c, 1.)*uShow;
}`,nd=l([2.44,Math.log(700)],[2.58,Math.log(70)],[2.7,Math.log(1.9)],[2.8,Math.log(.155)],[2.9,Math.log(.08)],[3,Math.log(.05)]),rd=e=>{let t=Math.exp(nd(e)),n=.61*(t/.08)**.75,r=Math.max(0,Math.asin(1/(1+t))-Math.atan((.02+.062/n)/1.25))*i(V(e,2.62,2.8)),a=-2.9*Math.tan(r),o=2.9/Math.cos(r),s=o/(1+t),c=d.norm([0,.016,-1]),l=c[1]*a-c[2]*2.9,u=l*l-(o*o-s*s),f=l-Math.sqrt(Math.max(u,0));return{R:s,y:a,scale:n,up:u>0?Math.atan2(c[1]*f-a,c[2]*f+2.9):0}},id={id:`orbit`,z:8,from:0,to:99,images:[`dot`,`beads`],create(e,t,{hole:n,walker:r},a,s){let u=ol(e,cu),f=e.program(du,uu,`beads`),p=e.program(td,void 0,`voyager`),m=au(e),g=new Float32Array(ou.length*4),_=new Float32Array(ou.flatMap((e,t)=>[t,1]));g.moving=!0;let v=e.instances([[1,4,g],[2,2,_]],ou.length),b=null,x=(e,t,{to:n=1,tip:r=0,light:i,width:a=.0011,tint:o,out:s,rough:c=1})=>u.draw(e,o,e=>{let o=e/cu,l=r>0?r*Math.exp(-(n-o)*26):0;return[...t(lu(o,s?s(o):0,c)),a*(1+.9*l),h((n-o)*cu+1)*i*(1+5*l)]}),S={ready:()=>u.ready()&&f.ready()&&p.ready()&&m.ready()&&n.ready(),beads:ou.map(e=>({id:e.id,x:0,y:0,r:0,alpha:0})),setYours(e){b=e},draw(a,u){let _=u.aspect<1.2?0:h((u.aspect-.9)/.6);X(V(a,3.02,3.4));let C=i(V(a,.02,1.3)),w=o(1,.0016,X(V(a,1.72,2.26))),T=y(Math.min(.25,u.aspect*.53),u.low?.42:.47,_),E=y(.0056,.0085,_),D=nu(_),O=D.unit,k=.215*O/y(.044,.062,_),A=o(O/E*T,T,C)*w,ee=o(O,E,C)*w,j=(u.ptr[1]*.03+.012*Math.sin(u.time*.21))*(1-C),M=l([.02,Math.PI-2.93],[.5,.34],[1.35,1.545])(a)-j,N=[y(.02,.16,_),y(.06,.015,_)],te=[y(0,T*su,_),y(.175+T*su,-.01,_)],P=[u.ptr[0]*.006,D.y+u.ptr[1]*.004],F=d.mix(N,d.mix(P,te,C),w),I=ti(Math.PI-M,u.ptr[0]*.06*(1-C),Math.PI+y(.12,0,C)),ne=1-_,[re,ie]=[Math.cos(ne*Math.PI/2),Math.sin(ne*Math.PI/2)],L=e=>{let t=1/(1-d.dot(e,I.eye)/y(6,40,C)),n=d.dot(e,I.r)*t,r=d.dot(e,I.u)*t;return[F[0]+A*(n*re-r*ie),F[1]+A*(n*ie+r*re)]};if(S.beads.forEach(e=>e.alpha=0),a<2.32){let e=1-X(V(a,1.6,2.05));e>0&&s.gap.draw(R,u,{part:1,x:F[0]-u.ptr[0]*.006*(1-C),y:F[1]-u.ptr[1]*.004*(1-C),free:0,u:{uLight:0,uE:k*o(1,E/O,C)*(1-.6*C)*w,uSkyL:y(.34,.17,C)*e,GOLD:[1,.5,.2]}});let r=l([.04,.01],[.5,.36],[.95,.83],[1.24,1])(a),i=1-X(V(a,2.05,2.3));a>.02&&x(u,L,{to:r,tip:1-c(a,1.2,1.5),light:y(.5,.95,C)*i,tint:[1,.86,.66],width:y(9e-4,.0013,_)}),ee>4e-4&&n.draw(u,{at:F,unit:ee,up:Math.PI-M,turn:u.ptr[0]*.06*(1-C),roll:Math.PI+y(.12,0,C),fire:1,glow:1-C*.6,fade:i});let d=y(.034,.047,_);ou.forEach((e,t)=>{let[n,i]=L(lu(e.f)),o=X(V(r,e.f-.004,e.f+.05)),s=o*(1-X(V(a,1.98,2.2))),l=Math.min(d*y(.4,1,o),A*.11);g.set([n,i,l,s],t*4),Object.assign(S.beads[t],{x:n,y:i,r:l,alpha:s*X(V(a,1.05,1.35))*(1-c(a,1.6,1.8))})}),v.update(0,g),f.use({uR:u.R},{tBeads:t.beads}),v.draw()}let ae=i(V(a,2.42,3));if(a>1.78&&a<2.86){let n=ed.w/Math.max(u.aspect*1.24,1.02)/o(1,7,ae)/y(.96,1.04,V(a,1.8,2.5));p.use({...u.common,uAt:N,uPx:n,uShow:X(V(a,1.82,2.2))*(1-X(V(a,2.52,2.82))),uSpeck:X(V(a,2,2.24))*(1-X(V(a,2.5,2.62)))},{tDot:t.dot}),e.fill()}let oe=X(V(a,3.1,3.36)),z={unit:y(.082,.205,_),ground:y(-.425,-.355,_),bulb:[y(.05,.4+.12*h(u.aspect-1.6,0,.6),_),0]};z.bulb[1]=z.ground+z.unit*3.1,z.feet=[z.bulb[0]-z.unit*.42,z.ground];let B=d.mix([0,0],z.bulb,i(V(a,3.02,3.42)));if(a>2.44&&a<2.92){let e=rd(a),t=i(V(a,2.48,2.78)),n=1-X(V(a,2.5,2.76)),r=d.norm([-.86,.34,y(.02,-.75,X(V(a,2.52,2.76)))]);s.cluster.globe(u,{at:[N[0]*n*2.32,N[1]*n*2.32+e.y],radius:e.R,turn:[-(y(40,77.59,t)*Math.PI)/180,y(2,12.97,t)*Math.PI/180-e.up],sun:[...r,1-X(V(a,2.66,2.8))],show:X(V(a,2.45,2.55)),lamps:X(V(a,2.57,2.72))*(1-X(V(a,2.8,2.88)))})}if(a>2.8&&a<3.44){let e=a<2.9?rd(a).scale:Math.exp(l([2.9,Math.log(.61)],[3,Math.log(.38)],[3.2,Math.log(.12)],[3.44,Math.log(.05)])(a)),[t,n]=[Math.cos(.15),Math.sin(.15)],r=d.mix([0,.02],B,X(V(a,2.94,3.08)));s.gap.draw(R,u,{fade:X(V(a,2.8,2.9))*(1-X(V(a,3.24,3.42))),u:{uEarth:1,uES:e,uEA:.15,uEC:[ut.x-e*(r[0]*t+r[1]*n),ut.y-e*(r[0]*n-r[1]*t)],uOn:2,uOff:l([2.96,.62],[3.12,.2],[3.26,0])(a),uHome:1-X(V(a,3.2,3.36)),uGlow:.8*(1-X(V(a,3,3.2)))}})}if(a>3.06){let e=[0,-.42*(1-i(V(a,3.06,3.5)))],n=y(Math.min(.15,u.aspect*.36),.285,_),o=[y(0,u.low?-.12:-.4-.12*h(u.aspect-1.6,0,.6),_)+n*su*.5,y(.318,.2,_)],s=d.add(z.feet,d.add(e,[0,-.026*z.unit]));m.draw(u,t.deepfield,{bulb:B,feet:s,unit:z.unit,ground:z.ground+e[1],on:y(.25,1,X(V(a,3.2,3.5))),post:X(V(a,3.22,3.42)),fade:oe,stars:.13,gap:o});let p=i(V(a,3.62,3.95)),S=i(V(a,3.98,4.16)),C=ot(K({time:u.time,head:y(.24,.02,p),wave:S}),rt({phase:.12+p*.76,head:.05}),.62*Math.sin(Math.PI*p)),w=1.5*X(V(a,3.26,3.5))*(1+.025*Math.sin(u.time*7.3)*Math.sin(u.time*2.9));r.draw(u,{feet:s,size:z.unit,pose:C,yaw:-Math.PI*p*.93,front:+(p>.42),fade:X(V(a,3.08,3.18)),key:[1,.66,.34],lamp:[.42,y(.35,-.85,p),3.02,Math.max(2.7*w,1e-4)],amb:[.055,.075,.13]});let T=X(V(a,4.02,4.3));if(T>0){let e=ti(Math.PI-.92,0,Math.PI+.1),r=t=>[o[0]+n*d.dot(t,e.r),o[1]+n*d.dot(t,e.u)];if(x(u,r,{light:.2*T,width:8e-4,tint:[1,.84,.62],rough:.3}),ou.forEach((e,t)=>{let[n,i]=r(lu(e.f,0,.3));g.set([n,i,y(.0075,.0095,_),T],t*4)}),v.update(0,g),f.use({uR:u.R},{tBeads:t.beads}),v.draw(),b){let e=b.length;x(u,r,{to:l([4.1,0],[4.34,1])(a),tip:1-c(a,4.3,4.4),light:.5*T,width:.001,tint:[.62,.8,1],out:t=>{let n=t*e,r=Math.floor(n);return .07+y(b[r%e],b[(r+1)%e],X(n-r))},rough:.3})}}}}};return S}},Q=e=>document.querySelector(e),ad=document.documentElement,od=new URLSearchParams(location.search),sd=od.has(`frame`),cd=od.has(`bare`),$=matchMedia(`(prefers-reduced-motion: reduce)`).matches||od.has(`still`),ld=!0,ud=e=>{e&&console.error(e),ld=!1,ad.classList.remove(`live`),document.querySelectorAll(`main [style]`).forEach(e=>e.removeAttribute(`style`))};(async()=>{let e=Q(`#sky`),t=v(e);if(!t)return ud();ad.classList.toggle(`bare`,cd),e.addEventListener(`webglcontextlost`,()=>ud()),sd||(history.scrollRestoration=`auto`);let n=Math.min(screen.width,screen.height)<600||(navigator.deviceMemory??8)<4,r={},i={},a={},o=e=>a[e]??=(async()=>{let i=await(await fetch(`./img/${e}.webp`)).blob(),a={premultiplyAlpha:`none`,colorSpaceConversion:`none`},o=await createImageBitmap(i,a);if(n&&o.width>1300){let e=Math.round(o.width/2),t=Math.round(o.height/2);o.close(),o=await createImageBitmap(i,{...a,resizeWidth:e,resizeHeight:t,resizeQuality:`medium`})}r[e]=t.picture(o,{wrap:e===`deepfield`?`mirror`:`clamp`}),o.close()})(),s=e=>a[`${e}.json`]??=fetch(`./img/${e}.json`).then(e=>e.json()).then(t=>i[e]=new Int16Array(t)),c=C(t),l=D(t.gl),u={walker:lt(t),ledge:sr(t),frame:lr(t),hole:ni(t)},d=E(t),f={},p=[la,ui,oo,uc,ss,cc,ru,rl,id],m={orbit:[`cluster`]},g=e=>{let t=f[e];return!!t&&(typeof t.ready!=`function`||t.ready())},_=e=>a[`place ${e}`]??=(async()=>{let n=p.find(t=>t.id===e);await Promise.all([...n.images.map(o),...(n.data??[]).map(s),...(m[e]??[]).map(_)]),f[e]=n.create(t,r,u,i,f)})(),b=1,x=1,S=0,w=1,T=0,O=0,k=0,A=10,N=0,P=0,F=null,I={at:[0,0],now:[0,0],px:[0,0],fresh:0},z=oe(Q(`main`),{still:$}),B=ce(),le=tt(),ue=()=>$?h(scrollY/x,0,L.length-1):h(scrollY/x,0,ne),de=e=>$?L[Math.round(e)]:ie(e),et=e=>$?L.reduce((t,n,r)=>Math.abs(n-e)<Math.abs(L[t]-e)?r:t,0):re(e),nt=Number(od.get(`scale`)),H=nt||Math.min(devicePixelRatio||1,n?1.5:1.75),U=ee({floor:Math.min(.8,.58/H),enough:1.35/H}),W=()=>{x=Math.max(e.getBoundingClientRect().height,1),Q(`#way`).style.height=`${Math.round((($?L.length-1:ne)+1)*x)}px`,b=Math.max(e.getBoundingClientRect().width,1);let[t,n]=[Math.max(2,Math.round(b*H)),Math.max(2,Math.round(x*H))];(e.width!==t||e.height!==n)&&Object.assign(e,{width:t,height:n}),S=Q(`.name`).getBoundingClientRect().bottom,z.measure(b,x)},G=(e,t=!1)=>{it(),t?(scrollTo(0,et(e)*x),O=ue()):Math.abs(e-T)<.05||(F=e)},K=e=>{let t=j.find(t=>t.id===e);if(!t)return!1;try{history.replaceState(null,``,`#${e}`)}catch{}return G(t.start+t.at),!0},rt=Q(`#drift`),q=null,it=()=>{q!==null&&(q=null,rt.setAttribute(`aria-pressed`,`false`))};rt.addEventListener(`click`,()=>{if(q!==null)return it();q=scrollY,rt.setAttribute(`aria-pressed`,`true`)}),$&&(rt.hidden=!0);let at=Q(`#sound`);at.addEventListener(`click`,async()=>at.setAttribute(`aria-pressed`,String(await le.toggle()))),addEventListener(`visibilitychange`,()=>le.hush(document.hidden));let ot=se(Q(`#map`),K);document.addEventListener(`click`,e=>{let t=e.target.closest?.(`a[href^="#"]`);t&&!e.defaultPrevented&&K(t.hash.slice(1))&&e.preventDefault()}),addEventListener(`hashchange`,()=>K(location.hash.slice(1))),Q(`main`).addEventListener(`focusin`,e=>{let t=z.cues.findLast(t=>t.el.contains(e.target));t&&t.shown<.5&&G(Math.min((t.b+t.c)/2,M.orbit+4.39))});let st=Array.from({length:5},()=>Q(`#labels`).appendChild(document.createElement(`span`))),ct=j.slice(1,9).map(e=>{let t=document.createElement(`a`);return t.href=`#${e.id}`,t.innerHTML=`<span>${e.name}</span>`,t.setAttribute(`aria-label`,`Back to ${e.name}`),Q(`#beads`).appendChild(t)});addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(I.at=[e.clientX/b*2-1,1-e.clientY/x*2],I.px=[(e.clientX-b/2)/x,.5-e.clientY/x],I.fresh=3.5)},{passive:!0});let J=e=>{let t=c.begin(w),n=Math.min(N,4.9)<4.9?Math.min(N,ae(T)):ae(T),r={R:t,aspect:t[0]/t[1],low:x<500,ptr:$?[0,0]:I.now,time:A,dt:e,speed:Math.abs(k),still:$,fine:od.has(`fine`),pointing:I.fresh>0,common:{uR:t,uPtr:$?[0,0]:I.now,uT:A}};T<M.cliffs+.75&&f.gap.draw(n,r);let i=null;for(let e of p){let t=T-M[e.id];t<=e.from||t>=e.to||(g(e.id)?f[e.id].draw(t,r):i=e.id)}let a=te(T),o=T-M.orbit,s=$?0:Math.abs(k),l=X(V(T,.4,1.4))*(1-X(V(o,1.6,2)));d.draw(r,{travel:T*.55,stretch:h(s*.035,.004,.22),show:.75*X(V(s,.12,1.7))*l});let u=a.id===`pulsar`?X(V(T-M.pulsar,1.2,1.75)):0,m=os(A),_=a.id===`pulsar`?1-u:0,v=z.draw(T,{time:A,film:N>=4.9?99:N,storm:_,beat:m*u}),y=$?0:.036*X(h(I.fresh/1.2))*X(V(T,1,1.4))*(1-X(V(o,2.9,3.2)));c.end({seed:$?1:Math.floor(A*24),lens:y,lensAt:I.px,rush:.12*X(V(s,1.6,7))*l,dim:1-P,shade:cd?[]:v.map(e=>({box:[e.x,e.y,e.w,e.h],k:e.k,reach:e.reach}))});let C=(e,t)=>e.classList.toggle(`on`,t);C(Q(`.name`),T>2.75),C(Q(`#hint`),N>=4.9&&T<.12&&q===null),ot.draw(T,a.id,T>.45&&!(o>.02&&o<3.4));let E=a.id===`worlds`?f.worlds?.labels??[]:[],D=[];[...st.keys()].sort((e,t)=>(E[e]?.z??0)-(E[t]?.z??0)).forEach(e=>{let t=st[e],n=E[e],i=n?n.a*(1-P):0;if(!(i<.01&&!t.dataset.on)){if(t.dataset.on=i<.01?``:`1`,n){t.textContent!==n.name&&(t.textContent=n.name,t.dataset.half=t.offsetWidth/2);let a=t.dataset.half/x,o=10/x,s=r.aspect/2-a-10/x,c=h(n.x,-s,s);i*=z.free(c,n.y,a+10/x,o)*f.worlds.free(e,c,n.y,a,o),i*=1-V(Math.abs(n.x),r.aspect/2-.01,r.aspect/2+.02),i*=1-V(n.y+o,.48-S/x,.5-S/x);for(let e of D)i*=1-e.a*(1-V(Math.max(Math.abs(c-e.x)-a-e.w,Math.abs(n.y-e.y)-2*o),0,.015));D.push({x:c,y:n.y,w:a,a:i}),t.style.transform=`translate(${(b/2+c*x).toFixed(1)}px, ${((.5-n.y)*x).toFixed(1)}px) translate(-50%, -50%)`}t.style.opacity=i.toFixed(2)}});let O=a.id===`orbit`||a.id===`return`?f.orbit?.beads??[]:[];return ct.forEach((e,t)=>{let n=O[t],i=n&&o>0?n.alpha*(1-P):0;if(i<.01&&!e.dataset.on||(e.dataset.on=i<.01?``:`1`,e.classList.toggle(`on`,i>.5),e.style.opacity=i.toFixed(2),!n))return;e.style.transform=`translate(${(b/2+n.x*x).toFixed(1)}px, ${((.5-n.y)*x).toFixed(1)}px)`;let a=Math.abs(n.x)>.36;e.style.setProperty(`--sx`,a?Math.sign(n.x):0),e.style.setProperty(`--sy`,a?0:-Math.sign(n.y)),e.firstChild.hidden=r.aspect<1.15}),{missing:i,place:a,beat:m,calm:u}};od.has(`pace`)&&(window.pace=U.now),sd&&(window.site={START:M,views:f,at(e,n=10,r=0){T=e,N=e<0?R+e:R,e<0&&(T=0),A=n,k=r,J(0),t.gl.finish()},point(e,t){I.now=[e,t],I.px=[e*b/2/x,t/2],I.fresh=9},bench(e,n=40){this.at(e);let r=new Uint8Array(4),i=t.gl,a=[];for(let e=0;e<n+20;e++){let t=performance.now();A+=.016,J(.016),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,r),e>=20&&a.push(performance.now()-t)}return a.sort((e,t)=>e-t)[n>>1]}});let Y=Q(`#ring`),ut=0,dt=()=>Y.style.setProperty(`--k`,(++ut/6).toFixed(2));for(await Promise.all([...ar.images.map(e=>o(e).then(dt)),...[`200 40px Spectral`,`italic 300 40px Spectral`,`300 40px Spectral`].map(e=>document.fonts.load(e).then(dt))]),await document.fonts.ready,f.gap=ar.create(t,r),f.gap.setName({name:`Priyesh Srivastava`,line:`AI researcher and engineer`,family:`Spectral`});!f.gap.ready();)await new Promise(e=>setTimeout(e,16));if(W(),addEventListener(`resize`,()=>{let[e,t]=[O,x];W(),!sd&&x!==t&&scrollTo(0,e*x)}),sd){for(await Promise.all(p.map(e=>_(e.id)));!p.every(e=>g(e.id));)await new Promise(e=>setTimeout(e,30));Y.classList.add(`done`),ad.classList.add(`begun`,`ready`);return}let en=j.find(e=>`#${e.id}`===location.hash);en&&scrollY<10&&G(en.start+en.at,!0),O=ue(),T=de(O),($||T>.3)&&(N=R),Y.classList.add(`done`),ad.classList.add(`begun`);let tn=[],nn=!0;(async()=>{await new Promise(e=>setTimeout(e,T>.3?0:700));let e=()=>j.indexOf(te(T)),t=new Set(p.map(e=>e.id));for(;t.size;){let n=[...t].sort((t,n)=>{let r=t=>j.findIndex(e=>e.id===t)-e();return Math.abs(r(t)<0?r(t)*3:r(t))-Math.abs(r(n)<0?r(n)*3:r(n))})[0];t.delete(n);try{await _(n)}catch{delete a[`place ${n}`],t.add(n),await new Promise(e=>setTimeout(e,3e3))}await new Promise(e=>(window.requestIdleCallback??setTimeout)(e,{timeout:200})),tn.push(n)}setTimeout(()=>nn=!1,1500)})();let rn=performance.now(),an=0,on=0,sn=e=>{if(ld){try{cn(e)}catch(e){return ud(e)}requestAnimationFrame(sn)}},cn=t=>{let n=(t-rn)/1e3;rn=t;let r=Math.min(n,.1);$||(A+=r),q!==null&&(Math.abs(scrollY-q)>4?it():(q+=r*.17*x,scrollTo(0,q),scrollY+innerHeight>=ad.scrollHeight-2&&it()));let i=ue(),a=$?Math.abs(de(i)-T)>.01:Math.abs(i-O)>2.6;if(F!==null||a?(P=Math.min(1,P+r*($?5:2.8)))>=1&&(F!==null&&scrollTo(0,et(F)*x),F=null,O=ue(),T=de(O),k=0):P=Math.max(0,P-r*($?5:1.7)),!$){let e=O;F===null&&!a&&(O+=(i-O)*(1-Math.exp(-r*7.5))),Math.abs(i-O)<3e-4&&(O=i),k=y(k,(O-e)/Math.max(r,.001),1-Math.exp(-r*10)),T=de(O)}N<4.9&&(N=Math.min(R,N+r*(1+9*h(T*3)))),I.fresh=Math.max(0,I.fresh-r);let o=1-Math.exp(-r*4.5);if(I.now=I.now.map((e,t)=>y(e,I.at[t],o)),tn.length&&Math.abs(k)<.2&&g(tn[0])){let e=tn.shift(),t=j.find(t=>t.id===e),n=c.begin(.3);f[t.id].draw(t.at,{R:n,aspect:n[0]/n[1],ptr:[0,0],time:A,dt:0,speed:0,still:$,pointing:!1,common:{uR:n,uPtr:[0,0],uT:A}})}if(f.orbit&&t-on>500&&T>M.orbit+3){on=t,f.orbit.setYours(B.line());let e=B.longest(),n=`The blue line is yours. It swings wide where you stayed and keeps close where you hurried.${e?` You stayed longest at ${e.replace(/^The/,`the`)}.`:``} It is drawn in your browser and goes nowhere else.`;Q(`#yours`).textContent!==n&&(Q(`#yours`).textContent=n)}let s=e.width*e.height/1e6;U.learn(n*1e3,l.read(),nn),w=nt?1:U.share(T,s),l.begin(U.weigh(T,s));let{missing:u,place:d,beat:p,calm:m}=J(r);l.end(),an=u?an+r:0;let v=Q(`#waiting`);an>.35&&!v.textContent&&(v.textContent=`Light from here is still on its way.`),v.classList.toggle(`on`,an>.35),u&&_(u),!document.hidden&&N>=4.9&&B.add(d.id,r),le.follow(T,d.id,{speed:Math.abs(k),beat:p,calm:m})};requestAnimationFrame(sn)})().catch(ud);