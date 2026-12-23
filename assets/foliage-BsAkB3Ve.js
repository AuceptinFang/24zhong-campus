import{$r as e,Ja as t,Rn as n,Wi as r,dr as i,no as a,ro as o,sr as s,tr as c,ut as l}from"./three.core-Dp-eO7LC.js";import{t as u}from"./world-DObi6VOw.js";var d={conifer:{coarse:.3,fine:.085,cut:1,bump:1,gap:1,tint:1,up:.8},trim:{coarse:.26,fine:.075,cut:0,bump:1,gap:1,tint:1,up:.8},hedge:{coarse:.24,fine:.07,cut:0,bump:1,gap:1.15,tint:1}},f={uLfPxK:{value:.001},uLfPxO:{value:.05},uLfBand:{value:new a(.02,.5)},uLfThr:{value:new a(.9,.24)}};typeof window<`u`&&(window.__foliage={U:f,KIND:d,GBUF_OWN:u,get KU(){return w},get SH(){return O}});var p=`
varying vec3 vLfP; varying vec3 vLfN; varying vec3 vLfV;
#ifdef LF_ORTHO
varying vec3 vLfW;
#endif`,m=`
{
  vec3 lp_ = transformed; vec3 ln_ = normal;
  mat3 m_ = mat3(modelMatrix);
#ifdef USE_INSTANCING
  mat3 im_ = mat3(instanceMatrix);
  lp_ = im_ * lp_;
  ln_ = im_ * (ln_ / vec3(dot(im_[0], im_[0]), dot(im_[1], im_[1]), dot(im_[2], im_[2])));
  vLfP = m_ * lp_;
  #ifdef USE_INSTANCING_COLOR
  vLfP += fract(sin(instanceColor * vec3(91.7, 47.3, 13.1) + dot(instanceColor, vec3(3.1, 7.7, 1.3))) * 437.58) * 61.0; // 每实例错开花纹（按实例色，冬天挪位也跟着走）
  #endif
#else
  vLfP = (modelMatrix * vec4(lp_, 1.0)).xyz;
#endif
  vLfN = normalize(mat3(viewMatrix) * (m_ * ln_));
  vLfV = mvPosition.xyz;
#ifdef LF_ORTHO
  { vec4 w_ = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    w_ = instanceMatrix * w_;
  #endif
    vLfW = (modelMatrix * w_).xyz; }
#endif
}`,h=`
varying vec3 vLfP; varying vec3 vLfN; varying vec3 vLfV;
#ifdef LF_ORTHO
varying vec3 vLfW; uniform vec3 uLfCam; uniform float uLfShR;
#endif
uniform float uLfPxK, uLfPxO, uLfCoarse, uLfFine, uLfCut, uLfUp, uLfShHole; uniform vec2 uLfBand, uLfThr;
uniform highp sampler3D tLfVor;
// 椭圆 Voronoi：返回 (最近叶的随机数 xyz, 归一化距离 w；叶心 0 → 叶缘约 0.5 → 叶缝 0.8+)。每片叶沿随机方向拉长（卵形叶）、大小不一。
// PERF：预先算好的 3D 贴图（vorTexture()：8×8×8 格一周期、每格 8 体素、三线性插值），一次取样代替逐片元 8 格哈希
vec4 lfVor(vec3 p) { vec4 t = texture(tLfVor, p * 0.125); return vec4(t.rgb, t.a * 1.2); }`,g=`
vec4 lfC = vec4(0.5), lfF = vec4(0.5); float lfWc = 0.0, lfWf = 0.0;
#ifdef LF_SHADE
// PERF：主渲染前 gbuf 已按同样的镂空画过深度（world.ts 的 AO 图 G 通道 = 该像素可见面的线性深度）。被前面叶子 / 物体挡住的叶片片元
// 直接丢掉，不算叶纹——带 discard 的材质在 TBDR（M 系列）上没有隐藏面消除，叶团层层叠叠的过度绘制全靠这一步省掉。
if (uAOOn > 0.5 && texelFetch(tAO, ivec2(gl_FragCoord.xy), 0).g < vViewPosition.z * 0.97 - 0.15) discard;
#endif
{
  // 阴影 pass（LF_ORTHO：平行光阴影是正交相机；three 只给 toon / 标准等材质传 isOrthographic，深度材质里它恒为 false，所以用宏）
#ifdef LF_ORTHO
  // PERF：阴影 pass 里执行了 discard 的叶团整块失去隐藏面消除（M4 实测：只要有镂空，不论洞多少，F58F 机位阴影 pass 约 +12 ms）。
  // 树荫的碎边与日斑只在近处看得出 → 只在离相机 uLfShR 米以内的叶团上镂空，远处照旧整团投影
  float px_ = uLfPxO / max(1e-3, 1.0 - smoothstep(0.6 * uLfShR, uLfShR, distance(vLfW, uLfCam)));
  vec3 vd_ = vec3(0.0, 0.0, 1.0);
#else
  float px_ = max(-vLfV.z, 0.0) * uLfPxK;                            // 一个像素多少米
  vec3 vd_ = normalize(-vLfV);
#endif
  lfWc = 1.0 - smoothstep(0.1, 0.24, px_ / uLfCoarse);               // 簇 < 约 4 像素淡出
  lfWf = 1.0 - smoothstep(0.1, 0.24, px_ / uLfFine);                 // 叶 < 约 4 像素淡出
  float ed_ = 1.0 - abs(dot(normalize(vLfN), vd_));                  // 0 正对 … 1 轮廓
  float s_ = smoothstep(uLfBand.x, uLfBand.y, ed_) * uLfCut;
  s_ *= 1.0 - uLfUp * smoothstep(0.55, 0.9, dot(normalize(vLfN), normalize(mat3(viewMatrix) * vec3(0.0, 1.0, 0.0)))); // 朝上的面（conifer）
  float tc_ = s_ * lfWc > 0.0 ? mix(uLfThr.x, uLfThr.y, s_ * lfWc) : 9.0; // 簇层阈值：越靠轮廓越只留簇心（簇缝透空）；轮廓带外不镂空
#ifdef LF_ORTHO
  // 树荫里的光斑（56A9 花架步道、70E4 广场：树荫里一块块亮的日斑，不是整片死黑）：阴影 pass 里叶团正对光线的面也按簇缝开洞，
  // 每层约 3 成 5 透光（阈值 0.53）；光线穿过两三层叶团都碰上洞才落到地上 → 稀疏的日斑。只进阴影，冠面看上去仍是密的
  if (uLfShHole > 0.0) tc_ = min(tc_, mix(9.0, uLfShHole, lfWc));
  lfWf = 0.0; // PERF：阴影只按簇层镂空（单片叶在 4096 阴影图上看不出）
#endif
#ifndef LF_SHADE
  if (tc_ > 2.0) { lfWc = 0.0; lfWf = 0.0; } // gbuf / 阴影只要镂空：不镂空的片元（轮廓带外，约一半）不算叶纹（叶层阈值此时也是 9，不镂空）
#endif
  // 先判簇层，丢掉的不再算叶层；叶层同时只留叶心（叶缝透空）
  if (lfWc > 0.0) lfC = lfVor(vLfP / uLfCoarse);
  if (lfC.w > tc_) discard;
  if (lfWf > 0.0) lfF = lfVor(vLfP / uLfFine + 17.0);
  if (s_ * lfWf > 0.0 && lfF.w > mix(uLfThr.x, uLfThr.y + 0.14, s_ * lfWf)) discard;
}`,_=`
{
  float gc_ = smoothstep(0.42, 0.8, lfC.w) * lfWc, gf_ = smoothstep(0.5, 0.85, lfF.w) * lfWf;
  // 叶缝 / 簇缝：冠内深暗空隙（照片里叶簇之间近黑的暗绿）
  // 按均值归一（gc_ / gf_ 的期望约 0.21 / 0.11，scratchpad 模拟）：叶缝压暗、叶面相应提亮，整体反照率不变
  // （不让整株变暗；雪 Pass 按"绿 + 反照率"认叶类、绿篱平顶挂雪帽的判定也不变）
  diffuseColor.rgb *= (1.0 - uLfGap * (0.5 * gc_ + 0.3 * gf_)) / (1.0 - uLfGap * (0.105 * lfWc + 0.033 * lfWf));
  // 每簇 / 每片叶明度与色相：少数偏黄绿 / 暖黄（受光叶），少数偏蓝绿深绿
  float lv_ = mix(0.5, lfF.x, lfWf) * 0.6 + mix(0.5, lfC.x, lfWc) * 0.4;
  diffuseColor.rgb *= 1.0 + uLfTint * 0.36 * (lv_ - 0.5);
  float hy_ = mix(mix(0.5, lfC.y, lfWc), lfF.y, lfWf * 0.6);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(1.1, 1.07, 0.72), uLfTint * smoothstep(0.74, 0.92, hy_));
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.9, 0.98), uLfTint * smoothstep(0.3, 0.1, hy_));
}`,v=`
{
  // 叶 / 簇法线随机偏转（世界空间随机向量 → 视空间；不随相机转动闪变）：卡通色阶按叶落档 → 受光面亮叶斑、背光面暗叶
  vec3 rn_ = (lfC.xyz - 0.5) * 0.5 * lfWc + (lfF.zxy - 0.5) * 1.4 * lfWf;
  rn_ *= uLfBump; rn_ *= min(1.0, 0.85 / max(length(rn_), 1e-4)); // 偏转量封顶：法线不翻、不归零（否则出 NaN 白点）
  normal = normalize(normal + mat3(viewMatrix) * rn_);
}`,y=`
{
  float k_ = uLfTint * (0.55 + 0.9 * mix(0.5, lfF.z, lfWf));
  outgoingLight += k_ * (reflectedLight.directDiffuse * vec3(0.3, 0.26, -0.05) + reflectedLight.indirectDiffuse * vec3(-0.06, 0.0, 0.05));
}`;function b(){let i=new Uint8Array(1048576),a=[],o=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};for(let e=0;e<512;e++)a.push([o(e*3+1),o(e*3+2),o(e*3+3)]);let s=(e,t,n)=>a[(e%8+8)%8+(t%8+8)%8*8+(n%8+8)%8*8*8],c=0;for(let e=0;e<64;e++)for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=(n+.5)/8,o=(t+.5)/8,l=(e+.5)/8,u=Math.floor(r),d=Math.floor(o),f=Math.floor(l),p=r-u,m=o-d,h=l-f,g=p>=.5?0:-1,_=m>=.5?0:-1,v=h>=.5?0:-1,y=9,b=a[0];for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){let r=g+n,i=_+t,a=v+e,o=s(u+r,d+i,f+a),c=r+.25+.5*o[0]-p,l=i+.25+.5*o[1]-m,x=a+.25+.5*o[2]-h,S=o[2]-.5+.001,C=o[0]-.5+.001,w=o[1]-.5+.001,T=Math.hypot(S,C,w);S/=T,C/=T,w/=T;let E=c*S+l*C+x*w,D=(c*c+l*l+x*x-.6*E*E)/(.45+.75*o[1]);D<y&&(y=D,b=o)}i[c++]=Math.round(b[0]*255),i[c++]=Math.round(b[1]*255),i[c++]=Math.round(b[2]*255),i[c++]=Math.min(255,Math.round(Math.sqrt(y)/1.2*255))}let u=new l(i,64,64,64);return u.format=e,u.type=t,u.minFilter=u.magFilter=n,u.wrapS=u.wrapT=u.wrapR=r,u.generateMipmaps=!1,u.needsUpdate=!0,u}var x=null,S={tLfVor:{value:null}};function C(e){let t=d[e];return{uLfCoarse:{value:t.coarse},uLfFine:{value:t.fine},uLfCut:{value:t.cut},uLfUp:{value:t.up??0},uLfShHole:{value:t.shHole??0},uLfBump:{value:t.bump},uLfGap:{value:t.gap},uLfTint:{value:t.tint}}}var w={conifer:C(`conifer`),trim:C(`trim`),hedge:C(`hedge`)};function T(e,t){x||(S.tLfVor.value=x=b()),Object.assign(e.uniforms,f,w[t],S),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>${p}`).replace(`#include <project_vertex>`,`#include <project_vertex>${m}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${h}\nvoid main() {`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>${g}`)}var E=typeof location<`u`&&/[?&]leaf=0/.test(location.search);function D(e,t){if(E||e.userData.leafKind)return e;e.userData.leafKind=t;let n=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(r,i)=>{n.call(e,r,i),T(r,t),r.fragmentShader=`#define LF_SHADE
`+r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uLfBump, uLfGap, uLfTint;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>${v}`).replace(`#include <color_fragment>`,`#include <color_fragment>${_}`).replace(`#include <opaque_fragment>`,`${y}\n#include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+`-leaf-`+t,e}var O={uLfCam:{value:new o},uLfShR:{value:22}},k={},A={};function j(e){let t=k[e];return t||(t=new i,t.allowOverride=!1,t.onBeforeCompile=t=>T(t,e),t.customProgramCacheKey=()=>`leafgbuf-`+e,k[e]=t)}function M(e){let t=A[e];return t||(t=new s,t.onBeforeCompile=t=>{T(t,e),Object.assign(t.uniforms,O),t.vertexShader=`#define LF_ORTHO
`+t.vertexShader,t.fragmentShader=`#define LF_ORTHO
`+t.fragmentShader},t.customProgramCacheKey=()=>`leafdepth-`+e,A[e]=t)}var N=new a;function P(e,t){if(E)return e;if(D(e.material,t),d[t].cut>0){u.set(e,j(t)),e.customDepthMaterial=M(t);let n=e.onBeforeShadow;e.onBeforeShadow=function(e,t,r,i,a,o,s){let c=i;c.isOrthographicCamera&&(f.uLfPxO.value=(c.right-c.left)/c.zoom/4096),n.call(this,e,t,r,i,a,o,s)}}let n=e.onBeforeRender;return e.onBeforeRender=function(e,t,r,i,a,o){let s=r;if(s.isPerspectiveCamera){O.uLfCam.value.setFromMatrixPosition(s.matrixWorld);let t=e.getRenderTarget()?.height??e.getDrawingBufferSize(N).y;f.uLfPxK.value=2*Math.tan(c.degToRad(s.fov)/2)/s.zoom/Math.max(1,t)}n.call(this,e,t,r,i,a,o)},e}export{D as n,P as t};