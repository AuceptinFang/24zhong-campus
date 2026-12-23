import{$r as e,Hn as t,Ja as n,Lt as r,Rn as i,Wr as a,dr as o,dt as s,in as c,ir as l,j as u,qt as d,ro as f,sn as p,sr as m,tr as h}from"./three.core-Dp-eO7LC.js";import{t as g}from"./world-BcpfndQQ.js";import{u as _}from"./geo-wWTiLuvt.js";var v=[{id:`broad`,len:.85,k:.8},{id:`plane`,len:1.15,k:.85},{id:`locust`,len:.95,k:.4},{id:`ginkgo`,len:.75,k:.75},{id:`persimmon`,len:.85,k:.55},{id:`maple`,len:.75,k:.75},{id:`cherry`,len:.8,k:.6},{id:`ailanthus`,len:1.15,k:.5},{id:`shrub`,len:.5,k:1},{id:`bamboo`,len:.8,k:.6},{id:`cedar`,len:1.3,k:1},{id:`meta`,len:.9,k:1},{id:`juniper`,len:.8,k:1}],y=e=>Math.max(0,v.findIndex(t=>t.id===(e??`broad`))),b=512;function x(e){if(e===`fan`){let e=[[0,0]];for(let t=0;t<=10;t++){let n=-.95+t*.19,r=t===5?.78:.96+.05*Math.sin(t*2.3);e.push([Math.cos(n)*r,Math.sin(n)*r*.85])}return e}if(e===`plane`||e===`maple`){let t=e===`plane`?[[-2,.42],[-1,.74],[0,1],[1,.74],[2,.42]]:[[-2.35,.4],[-1.5,.66],[-.72,.9],[0,1],[.72,.9],[1.5,.66],[2.35,.4]],n=e===`plane`?.5:.3,r=[[0,0]];return t.forEach(([i,a],o)=>{let s=(e,t)=>r.push([.3+Math.cos(e)*t*.7,Math.sin(e)*t*.78]);e===`plane`?(s(i-.2,a*.74),s(i,a),s(i+.2,a*.74)):s(i,a),o<t.length-1&&s((i+t[o+1][0])/2,n)}),r}let t=e===`ovate`?.31:e===`ellip`?.24:.14,n=e===`ovate`?.38:.48,r=[];for(let e of[1,-1])for(let i=0;i<=7;i++){let a=e>0?i/7:1-i/7,o=a<n?a/n:(1-a)/(1-n);r.push([a,e*t*Math.sin(o*Math.PI/2)**(a<n?.75:1.15)])}return r}var ee=class{ink=1;data;mask;r;constructor(e){let t=e=>{let t=document.createElement(`canvas`);t.width=t.height=b;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.fillStyle=e,n.fillRect(0,0,b,b),n.lineCap=n.lineJoin=`round`,n};this.data=t(`rgb(110,128,0)`),this.mask=t(`#000`),this.r=_(e),this.r(),this.r()}twig(e,t){for(let n of[this.data,this.mask]){n.strokeStyle=n===this.mask?`#fff`:`rgb(120,128,255)`;for(let r=1;r<e.length;r++)n.lineWidth=t*(1-.6*r/e.length),n.beginPath(),n.moveTo(...e[r-1]),n.lineTo(...e[r]),n.stroke()}}leaf(e,t,n,r,i,a,o=1){let s=this.data,c=this.mask,l=Math.round(this.r()*255),u=e=>Math.round(h.clamp(a*e,0,1)*255),d=(t,n=0)=>{t.beginPath(),t.moveTo(0,0);for(let[r,a]of e)t.lineTo(r*i,(n&&a*n<0?0:a)*i*o);t.closePath()};for(let e of[s,c])e.save(),e.translate(t,n),e.rotate(r);c.fillStyle=`#fff`,d(c),c.fill(),s.fillStyle=`rgb(${u(1.12)},${l},0)`,d(s),s.fill(),s.fillStyle=`rgb(${u(.86)},${l},0)`,d(s,1),s.fill(),s.strokeStyle=`rgb(${u(.5)},${l},0)`,s.lineWidth=Math.max(1,i*.035*this.ink),d(s),s.stroke(),i>30&&(s.lineWidth=Math.max(1,i*.022),s.beginPath(),s.moveTo(0,0),s.lineTo(i*.9,0),s.stroke());for(let e of[s,c])e.restore()}out(e,t){let n=this.data.getImageData(0,0,b,b).data,r=this.mask.getImageData(0,0,b,b).data,i=t*b*b*4;for(let t=0;t<n.length;t+=4)e[i+t]=n[t],e[i+t+1]=n[t+1],e[i+t+2]=n[t+2],e[i+t+3]=r[t]}};function S(e,t,n=1){let r=new ee(e.length*971+e.charCodeAt(0)*37+e.charCodeAt(1)),i=r.r,a=b/t;n>1&&(r.ink=2);let o=Math.PI/2,s=[b/2,510],c=(e,t,n,r,i=6)=>{let a=[e],[o,s]=e,c=t;for(let e=0;e<i;e++)o+=Math.cos(c)*n/i,s+=Math.sin(c)*n/i,c+=r/i,a.push([o,s]);return a},l=(e,t)=>{let n=Math.min(e.length-1.001,t*(e.length-1)),r=Math.floor(n),i=n-r,a=e[r],o=e[r+1];return[a[0]+(o[0]-a[0])*i,a[1]+(o[1]-a[1])*i,Math.atan2(o[1]-a[1],o[0]-a[0])]},u=c(s,-o+.12,b*.84,-.25),d=e=>n>1?.24+.24*e+i()*.5:.28+.34*e+i()*.3,f=(o,s,f,p,m=1,h=.9,g=1,_=.46)=>{let v=Math.max(1,Math.min(e===`cedar`||e===`juniper`?1+(n-1)*.5:n,.26*t/s));s*=v,f*=v,p=Math.max(5,Math.round(p/v**.3)),v>1.5&&(g=1);let y=(e,t,c)=>{let u=Math.max(2,Math.round(t/a/f));for(let t=0;t<=u;t++){let[f,p,_]=l(e,.12+.88*t/u);for(let e=0;e<g;e++){let l=(t+e)%2?1:-1;r.leaf(o,f,p,_+(t===u&&e===0?0:l*(h*(.7+i()*.6))+(i()-.5)*.4),s*a*(n>1?.6+i()*.45:.78+i()*.4),d(c),m*(.75+i()*.35))}}};for(let e=+(n>1);e<2;e++)for(let t=0;t<p;t++){let n=.1+.74*(t+(e?.5:0))/p,[a,o,s]=l(u,n),d=(t+e)%2?1:-1,f=b*_*(1.05-.6*n)*(.8+i()*.35),m=c([a,o],s+d*(.95-.3*n+i()*.2),f,-d*.4);r.twig(m,5),y(m,f,e*.6+.25*i())}r.twig(u,8),y(u.slice(2),b*.55,1)},p=(e,t,o,s,f,p,m)=>{o=Math.max(3,Math.round(o/Math.sqrt(n))),s*=Math.min(Math.sqrt(n),1.6);let h=(n,u,p,m)=>{let h=t*a*(.75+i()*.4),g=c([n,u],p,h,(i()-.5)*.9),_=d(m);r.twig(g,2.5);for(let t=0;t<o;t++)for(let n of[-1,1]){let[c,u,d]=l(g,.16+.8*t/o);r.leaf(e,c,u,d+n*(1.15-.35*t/o),s*a*(.85+i()*.25)*(1-.25*Math.abs(t/o-.45)),_*(.9+i()*.2),f)}let[v,y,b]=l(g,.98);r.leaf(e,v,y,b,s*a,_,f)};for(let e=+(n>1);e<2;e++)for(let t=0;t<p;t++){let n=.05+.85*(t+e*.5)/p,[a,o,s]=l(u,n),d=(t+e)%2?1:-1,f=c([a,o],s+d*.8,b*m*(1-.65*n),-d*.3);r.twig(f,4);let g=l(f,1);h(g[0],g[1],g[2]+d*.25,e*.6+i()*.3);let _=l(f,.45);if(h(_[0],_[1],_[2]-d*.9,e*.6),m>.15){let t=l(f,.65);h(t[0],t[1],t[2]+d*.95,e*.6+i()*.2)}}r.twig(u,7);let g=l(u,.86);for(let e of[-.7,.7,0])h(g[0],g[1],g[2]+e,.9)};switch(e){case`plane`:f(x(`plane`),.19,.12,5,1,.95,1,.42);break;case`locust`:p(x(`ellip`),.24,7,.05,1.35,5,.26);break;case`ailanthus`:p(x(`lance`),.46,9,.115,.95,4,.1);break;case`ginkgo`:f(x(`fan`),.075,.075,6,1,1.1,2);break;case`persimmon`:f(x(`ovate`),.145,.075,5,1,.85);break;case`maple`:f(x(`maple`),.1,.065,6,1,1);break;case`cherry`:f(x(`ellip`),.115,.06,6,1.1,.8);break;case`shrub`:f(x(`ovate`),.05,.026,8,1,.9);break;case`cedar`:f(x(`lance`),.075,.021,9,1.1,.75,2,.4);break;case`meta`:p(x(`lance`),.2,10,.032,1.5,8,.24);break;case`juniper`:f(x(`lance`),.05,.016,10,1.3,.45,2,.34);break;case`bamboo`:f(x(`lance`),.15,.07,6,1,.55,2);break;default:f(x(`ovate`),.095,.052,6,1,.9)}return r}var C={tLc:{value:null},tLcF:{value:null},uLcLen:{value:v.map(e=>e.len)},uLcK:{value:v.map(e=>e.k)}};function w(){let e=new Uint8Array(b*b*4*v.length);return v.forEach((t,n)=>S(t.id,t.len).out(e,n)),{data:e,N:b,n:v.length}}var T=128,te=[1.8,3];function ne(){let e=new Uint8Array(65536*v.length*2),t=document.createElement(`canvas`);t.width=t.height=T;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.imageSmoothingQuality=`high`,v.forEach((t,r)=>te.forEach((i,a)=>{let o=S(t.id,t.len,i),s=(r*2+a)*T*T*4;[o.data,o.mask].forEach((t,r)=>{n.drawImage(t.canvas,0,0,T,T);let i=n.getImageData(0,0,T,T).data;for(let t=0;t<i.length;t+=4)r?e[s+t+3]=i[t]:(e[s+t]=i[t],e[s+t+1]=i[t+1],e[s+t+2]=i[t+2])})})),{data:e,N:T,n:v.length*2}}function re(){if(!C.tLc.value)for(let[r,{data:a,N:o,n:c}]of[[C.tLc,w()],[C.tLcF,ne()]]){let l=new s(a,o,o,c);l.format=e,l.type=n,l.minFilter=t,l.magFilter=i,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,r.value=l}}function E(e,t,n,r,i,a,o=0){let s=new f().crossVectors(r,n).normalize(),c=e.pos.length/3,l=new f;for(let c=0;c<=1;c++)for(let u=-1;u<=1;u++){let d=c;l.copy(n).multiplyScalar(d+o).addScaledVector(r,u*.5).addScaledVector(s,-Math.abs(u)*.14-d*d*.16),e.o.push(l.x,l.y,l.z),e.c.push(t.x,t.y,t.z),e.rnd.push(a),l.multiplyScalar(i).add(t),e.pos.push(l.x,l.y,l.z);let f=l.clone().normalize();e.nrm.push(f.x,f.y,f.z),e.uv.push(u*.5+.5,1-d)}for(let t=0;t<2;t++){let n=c+t;e.idx.push(n,n+1,n+3,n+1,n+4,n+3)}}function D(e){let t=new u,n=(e,n,i)=>t.setAttribute(e,new r(n,i));return n(`position`,e.pos,3),n(`normal`,e.nrm,3),n(`uv`,e.uv,2),n(`aC`,e.c,3),n(`aO`,e.o,3),n(`aRnd`,e.rnd,1),t.setIndex(e.idx),t}var O=()=>({pos:[],nrm:[],uv:[],c:[],o:[],rnd:[],idx:[]});function k(e=20,t=11,n=!1){let r=_(t),i=O(),a=new f(0,1,0);for(let t=0;t<e;t++){let o=t<e/2?t*2:(t-Math.floor(e/2))*2+1,s=1-2*(o+.5)/e,c=o*2.39996+r()*.4,l=Math.sqrt(1-s*s),u=new f(Math.cos(c)*l,s,Math.sin(c)*l),d=new f(r()-.5,r()-.5,r()-.5).cross(u).normalize(),p=n||o%5<3,m=u.clone().multiplyScalar(n?.42:p?.55:1).addScaledVector(d,p?.85:.35).addScaledVector(a,.12).normalize(),h=u.clone().addScaledVector(m,-u.dot(m));h.lengthSq()<.02&&h.copy(d),h.normalize();let g=new f().crossVectors(m,h).applyAxisAngle(m,(r()-.5)*1.2).normalize();E(i,u.clone().multiplyScalar(n?1.08:p?.62:.3+r()*.2).addScaledVector(m,n?-.22:-.32),m,g,.85,(o*.61803+.13)%1)}return D(i)}function A(){let e=O(),t=new f(0,1,0),n=new f;return E(e,n,t,new f(1,0,0),1,.3,-.5),E(e,n,t,new f(.25,0,1).normalize(),1,.7,-.5),D(e)}function j(e=14){let t=_(77),n=O(),r=new f(0,1,0),i=[];for(let a=0;a<e;a++){let o=(a+(t()-.5)*.6)/e*Math.PI*2;[[.56,0,.46],[.4,.6,.42],[.24,-.65,.46]].forEach(([e,s,c],l)=>{let u=o+s*.25,d=new f(Math.cos(o+s),.2-t()*.65,Math.sin(o+s)).normalize(),p=new f().crossVectors(d,r).normalize().applyAxisAngle(d,(t()-.5)*1.1),m=new f(Math.cos(u)*e,.1-e*.12+(t()-.5)*.5,Math.sin(u)*e),h=c*(.85+t()*.3),g=t();i.push([l===0?0:(a+l)%2&&l===1+ +(a%4>1)?1:2,()=>{E(n,m,d,p,h,g);for(let e=n.o.length-18;e<n.o.length;e++)n.o[e]*=h}])})}return i.sort((e,t)=>e[0]-t[0]).forEach(e=>e[1]()),D(n)}function M(e,t){let n=_(505),r=O(),i=new f(0,1,0);for(let a of e){let e=new f(Math.cos(a.ang)*Math.cos(a.lift),Math.sin(a.lift),-Math.sin(a.ang)*Math.cos(a.lift)),o=new f().crossVectors(e,i).normalize();for(let s=0;s<=t;s++){let c=s===t,l=c?.72:(s+.35)/t*.85,u=c?0:s%2?1:-1,d=(.038+a.len*.42)*(c?1:1-.3*l)*(.85+n()*.3),p=e.clone().addScaledVector(o,u*(.8+n()*.3)).setY(e.y*.6-.05-n()*.25).normalize(),m=new f().crossVectors(p,i).normalize().applyAxisAngle(p,(n()-.5)*1.3);E(r,new f(0,a.y,0).addScaledVector(e,a.len*l),p,m,d,n())}}return D(r)}function N(e,t,n,r){return $(e,`meta`,r,M(t,n))}var P=65,F=105,I=.15,L=`
attribute vec3 aC, aO; attribute float aRnd; attribute float aSp; attribute vec4 aOut;
uniform float uLcLen[${v.length}], uLcK[${v.length}];
varying vec2 vLcUv; varying vec3 vLcQ; varying float vLcR; flat varying float vLcSp;`,R=`
vec3 transformed;
{
  mat3 im_ = mat3(instanceMatrix);
  vec3 sc_ = vec3(length(im_[0]), length(im_[1]), length(im_[2]));
  float dist_ = distance(cameraPosition, (modelMatrix * instanceMatrix[3]).xyz);
#if defined(LC_SPRAY)
  float L_ = sc_.x;
  if (aOut.w == 0.0 && aOut.x > 0.0) L_ *= mix(1.0, step(aOut.x, ${I}) * 1.7, smoothstep(25.0, 60.0, dist_)); // 绿篱叶：近处铺满，远处留一成半、放大（篱体自带叶纹）
#elif defined(LC_SHELL)
  float L_ = min(uLcLen[int(aSp)], 0.42 * sc_.x); // 修剪面：短枝，贴在球体起伏之外，正对镜头的一面也是叶（606B）
#elif defined(LC_TIER)
  float L_ = max(sc_.x, 1.1); // 枝长已写进几何；树顶几层很窄，枝不能跟着缩没了（B263 远看只剩光杆）
#elif defined(LC_META)
  float L_ = 1.0;
#else
  float L_ = max((int(aSp) == ${y(`shrub`)} ? 0.72 : 0.45) * sc_.x, min(uLcLen[int(aSp)] * (0.8 + 0.4 * aRnd), (aOut.w > 0.0 ? 1.9 * sc_.x : min(sc_.x, 1.7 * sc_.y)))); // 枝长按米；特别大 / 特别小的叶簇才跟着缩放；灌丛要密实，枝放长到盖住（DA2B 明德楼墙脚）
#endif
#ifdef LC_HALF
  { // 后一半枝在阴影里、在远处收成一点，前一半放大补上；整片都远时 CPU 端直接只画前一半（LOD）
#ifdef LC_DEPTH
    float red_ = 1.0;
#else
    float red_ = smoothstep(${P}.0, ${F}.0, dist_);
#endif
    L_ *= gl_VertexID >= LC_HALF ? 1.0 - red_ : mix(1.0, 1.38, red_);
  }
#endif
#ifdef LC_META
  transformed = position; // 枝长已写进几何
#else
  transformed = aC + aO * L_ / sc_;
#endif
#ifdef LC_TIER
  if (int(aSp) == ${v.length-1}) transformed.y += 0.5 * length(aO.xz) * L_ / sc_.y; // 圆柏的枝斜上，雪松的枝平展下垂
#elif !defined(LC_SPRAY) && !defined(LC_META)
  if (int(aSp) == ${v.length-1}) transformed.y += 0.25 * length(aO.xz) * L_ / sc_.y; // 圆柏篱的枝梢朝上（1CF7）
#ifdef LC_DEPTH
  float far_ = 0.0;
#else
  float far_ = int(aSp) == ${y(`locust`)} ? smoothstep(110.0, 170.0, dist_) : smoothstep(35.0, 90.0, dist_); // 远看枝全画上，树冠连成片（76BB / E648）；槐冠本来就透，隔着院子也要看得见后面的楼（A6C2）
#endif
  if (aRnd > mix(uLcK[int(aSp)], 1.0, far_)) transformed = vec3(0.0); // 疏冠树种：多出的枝缩成一点
#endif
  vec3 w_ = im_ * transformed;
  vLcQ = aOut.w > 0.0 ? aOut.xyz + w_ * aOut.w : normalize(w_ + vec3(0.0, 0.2 * sc_.y, 0.0)) * 0.9;
#ifdef LC_META
  vLcQ = (im_ * (transformed - vec3(0.0, 0.66, 0.0))) / sc_ * vec3(aOut.w, 2.6, aOut.w); // aOut.w = 1 / 冠半径（相对树高）
#endif
  vLcUv = uv; vLcSp = aSp;
  vLcR = fract(aRnd * 7.13 + dot(instanceMatrix[3].xyz, vec3(3.17, 1.73, 5.39)));
}`,z=`
uniform highp sampler2DArray tLc, tLcF;
varying vec2 vLcUv; varying vec3 vLcQ; varying float vLcR; flat varying float vLcSp;`,B=`
#ifdef LC_SHADE
if (uAOOn > 0.5 && texelFetch(tAO, ivec2(gl_FragCoord.xy), 0).g < vViewPosition.z * 0.97 - 0.15) discard; // 描边预渲染里已被挡住的片元不再着色
#endif
vec4 lc;
{
  vec2 dx_ = dFdx(vLcUv), dy_ = dFdy(vLcUv);
  float lod_ = log2(max(max(length(dx_), length(dy_)) * ${b}.0, 1.0));       // 一个像素跨多少贴图像素（2 的幂）
  // 近看用真实叶片；叶子小于几个像素后换概括画法（两级，渐变过渡）
  float a_ = smoothstep(1.6, 2.3, lod_), b_ = smoothstep(4.2, 5.2, lod_), l_ = vLcSp * 2.0;
  if (a_ <= 0.0) lc = textureGrad(tLc, vec3(vLcUv, vLcSp), dx_, dy_);
  else if (a_ < 1.0) lc = mix(textureGrad(tLc, vec3(vLcUv, vLcSp), dx_, dy_), textureGrad(tLcF, vec3(vLcUv, l_), dx_, dy_), a_);
  else if (b_ <= 0.0) lc = textureGrad(tLcF, vec3(vLcUv, l_), dx_, dy_);
  else if (b_ < 1.0) lc = mix(textureGrad(tLcF, vec3(vLcUv, l_), dx_, dy_), textureGrad(tLcF, vec3(vLcUv, l_ + 1.0), dx_, dy_), b_);
  else lc = textureGrad(tLcF, vec3(vLcUv, l_ + 1.0), dx_, dy_);
#ifdef LC_TIER
  if (lc.a < mix(0.5, 0.24, smoothstep(3.5, 6.0, lod_))) discard; // 针叶细，远处放宽才不秃
#else
  if (lc.a < mix(0.5, 0.38, smoothstep(4.5, 6.5, lod_))) discard;
#endif
}`,V=`
{
  float d_ = length(vLcQ), in_ = smoothstep(0.3, 1.0, d_), up_ = smoothstep(-0.9, 0.7, vLcQ.y);
#ifdef LC_META
  in_ = mix(0.7, 1.0, in_); up_ = mix(0.5, 1.0, up_); // 水杉冠窄叶疏、透光，冠心不压暗（6C80）
#endif
  diffuseColor.rgb *= mix(0.36, 1.04, in_) * mix(0.68, 1.08, up_) * (0.84 + 0.28 * vLcR);
  diffuseColor.rgb *= vec3(0.72, 0.86, 0.78);                                                // 夏季叶偏深绿（118E / A6A6 / 70E4），调用方色板偏浅黄
  { float y_ = diffuseColor.r / max(diffuseColor.g, 1e-4); y_ = smoothstep(0.3, 0.55, y_) * (1.0 - smoothstep(0.88, 0.98, y_)); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.72, 0.84, 0.94), y_); } // 嫩黄绿再压一档（606B / 717B 夏季是中深绿）；红黄彩叶品种不动
  diffuseColor.rgb *= (0.2 + 1.45 * lc.r) * mix(1.12, 0.72, smoothstep(0.15, 0.95, vLcUv.y)); // 枝梢亮、枝基暗：枝与枝叠压分得开
  float h_ = lc.g * 0.6 + vLcR * 0.4;
  diffuseColor.rgb *= mix(vec3(1.0), vec3(1.16, 1.09, 0.7), smoothstep(0.62, 0.95, h_));   // 少数偏黄绿
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.76, 0.9, 0.98), smoothstep(0.38, 0.1, h_));    // 少数偏蓝绿
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.075, 0.055, 0.04), smoothstep(0.4, 0.8, lc.b) * 0.85); // 枝条
}`,H=`normalize(mat3(viewMatrix) * (normalize(vLcQ + vec3(1e-4)) + vec3(0.0, 0.25, 0.0)))`,U=`
{
  vec3 j_ = vec3(vLcR, fract(vLcR * 5.7), fract(vLcR * 9.3)) - 0.5, k_ = vec3(lc.g, fract(lc.g * 4.7), fract(lc.g * 8.3)) - 0.5;
  normal = normalize(${H} + mat3(viewMatrix) * (j_ * 0.8 + k_ * 0.55));
}`,W=`
outgoingLight += (0.6 + 0.8 * lc.g) * (reflectedLight.directDiffuse * vec3(0.13, 0.13, -0.02) + reflectedLight.indirectDiffuse * vec3(-0.06, 0.0, 0.05));
{ // 自冠下仰看：叶背透光发黄绿（1871 法桐、606B / 56A9 头顶的枝叶）
  float up_ = smoothstep(0.05, 0.6, dot(-normalize(vViewPosition), (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
  outgoingLight += reflectedLight.indirectDiffuse * vec3(1.15, 1.25, 0.25) * up_ * smoothstep(0.25, 0.8, length(vLcQ)) * (0.35 + 0.65 * lc.g);
}`,G={tuft:`#define LC_HALF 60
`,spray:`#define LC_SPRAY
#define LC_HALF 6
`,shell:`#define LC_SHELL
#define LC_HALF 288
`,tier:`#define LC_TIER
#define LC_HALF 126
`,meta:`#define LC_META
`};function K(e,t){re(),Object.assign(e.uniforms,C),e.vertexShader=t+e.vertexShader.replace(`void main() {`,`${L}\nvoid main() {`).replace(`#include <begin_vertex>`,R),e.fragmentShader=t+e.fragmentShader.replace(`void main() {`,`${z}\nvoid main() {`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>${B}`)}function ie(e,t){if(e.userData.leafKind===`card`)return e;let n=G[t];e.side=2,e.userData.leafKind=`card`;let r=e.onBeforeCompile;return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),K(t,`#define LC_SHADE
`+n),t.fragmentShader=t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>${V}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>${U}`).replace(`#include <opaque_fragment>`,`${W}\n#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`leafcard`+n,e}var q={};function J(e,t){let n=e+t,r=(e===`depth`?`#define LC_DEPTH
`:``)+G[t];if(q[n])return q[n];let i=e===`gbuf`?new o({side:2}):new m({side:2});return e===`gbuf`&&(i.allowOverride=!1),i.onBeforeCompile=t=>{K(t,r),e===`gbuf`&&(t.fragmentShader=t.fragmentShader.replace(/\}\s*$/,`gl_FragColor = vec4(${H} * 0.5 + 0.5, 0.5);\n}`))},i.customProgramCacheKey=()=>`leafcard-`+n,q[n]=i}var Y=null;function ae(e){return Y||(Y=new o({side:2}),Y.allowOverride=!1,Y.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(/\}\s*$/,`gl_FragColor.a = 0.5;
}`)},Y.customProgramCacheKey=()=>`softgbuf`),g.set(e,Y),e}function X(e,t,n){e.geometry.attributes.aSp.setX(t,y(n.sp));let r=n.out;e.geometry.attributes.aOut.setXYZW(t,r?r[0]:0,r?r[1]:0,r?r[2]:0,r?r[3]:0)}var oe={};function Z(e,t=45){let n=new Map;for(let r of e){let e=`${Math.floor(r.m.elements[12]/t)},${Math.floor(r.m.elements[14]/t)}`,i=n.get(e);i?i.push(r):n.set(e,[r])}return[...n.values()]}function Q(e){e.computeBoundingSphere(),e.boundingSphere.radius+=1.5,e.frustumCulled=!0}function $(e,t,n,r){let i=r??(oe[t]??=t===`tuft`?k():t===`shell`?k(96,23,!0):t===`tier`?j():A()),a=new u;a.setIndex(i.index);for(let e of Object.keys(i.attributes))a.setAttribute(e,i.attributes[e]);a.setAttribute(`aSp`,new c(new Float32Array(e),1)),a.setAttribute(`aOut`,new c(new Float32Array(e*4),4));let o=new p(a,ie(n,t),e);if(g.set(o,J(`gbuf`,t)),o.customDepthMaterial=J(`depth`,t),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.renderOrder=1,t!==`meta`){let e=i.index.count/2,t=new f;o.onBeforeShadow=()=>{a.setDrawRange(0,e)},o.onBeforeRender=(n,r,i)=>{let s=!1,c=o.boundingSphere;c&&i.isPerspectiveCamera&&(s=t.copy(c.center).applyMatrix4(o.matrixWorld).distanceTo(i.position)-c.radius>F),a.setDrawRange(0,s?e:1/0)}}return o}function se(e,t,n=52){let r=_(5077),i=[],o=new f,s=new a,c=new f,u=new a,p=new f(0,1,0);for(let t of e){t.m.decompose(o,s,c);for(let[e,d]of[[1,1],[0,1],[0,-1],[2,1],[2,-1]]){let m=e===1?c.x*c.z:e===0?c.y*c.z:c.x*c.y,h=Math.round(m*n*(e===1?2.4:1)),g=r(),_=r();for(let n=0;n<h;n++){let m=new f(0,0,0),h=(g+n*.7548777+r()*.06)%1-.5,v=(_+n*.5698403+r()*.06)%1,y=new f((r()-.5)*1.7,(r()-.3)*1.2,(r()-.5)*1.7);m.set(h*.94,.04+v*.92,e===1?(v-.5)*.9:h*.94),e===1?m.y=1.02+.03/c.y:m.setComponent(e,d*.5),t.skew&&(m.x-=t.skew*(m.x+.5)*(m.z+.5)),y.setComponent(e,e===1?n%5<2?.04+r()*.12:.25+r()*.6:d*(.05+r()*.22));let b=.19+r()*.08;u.setFromUnitVectors(p,y.normalize()).multiply(new a().setFromAxisAngle(p,r()*6.28));let x=new l().compose(m.multiply(c).applyQuaternion(s).add(o),s.clone().multiply(u),new f(b,b,b));i.push({m:x,k:r(),c:t.c.clone().multiplyScalar((1.2+r()*.4)*(e===1?1:(.55+.3*v)*(e===0?.42:1)))})}}}if(!i.length)return null;let m=new d;for(let e of Z(i,30)){e.sort((e,t)=>e.k-t.k);let n=$(e.length,`spray`,t),r=e.filter(e=>e.k<=I).length,i=new f;e.forEach((e,t)=>{n.setMatrixAt(t,e.m),n.setColorAt(t,e.c),X(n,t,{sp:`shrub`,out:[Math.max(.001,e.k),0,0,0]})}),n.castShadow=!1,Q(n),m.add(n);let a=n.onBeforeRender;n.onBeforeRender=(...t)=>{a.apply(n,t),n.count=i.copy(n.boundingSphere.center).applyMatrix4(n.matrixWorld).distanceTo(t[2].position)-n.boundingSphere.radius>60?r:e.length}}return m}export{N as a,$ as i,Q as n,X as o,se as r,ae as s,Z as t};