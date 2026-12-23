import{$r as e,L as t,Qi as n,U as r,Wi as i,Wn as a,_r as o,ft as s,hr as c,io as l,or as u,ro as d,tr as f}from"./three.core-Dp-eO7LC.js";var p={skyTop:6269158,skyHorizon:14478325,haze:15003380,sunWarm:16774108,mainRed:10238510,mainGray:13223357,mainTrim:15197146,stoneBase:9277848,stoneBaseDark:7304316,brick:10893867,brickDark:8663071,brickLight:12540485,cream:15525592,whiteTile:15263971,whiteTileJoint:13224644,hallBrown:8206896,roofGreen:5940620,roofGreenLight:8175782,roofGreenDark:4292715,cupolaDark:4867136,glass:6127512,glassLight:11126488,frameWhite:15921644,steel:12172737,black:2894894,paving:12828856,pavingDark:11117980,asphalt:5922145,asphaltLight:7106419,curb:11907754,lawn:5996345,lawnLight:8099405,lawnDark:4219434,lawnDry:9210449,hedge:3963438,hedgeLight:6068798,trackBlue:3105464,fieldGreen:3115610,water:5939140,waterDeep:3898019,leaf:6134332,leafLight:8829781,leafDark:3960362,trunk:4865331,soil:8020552,soilDark:5916726,clay:11045474,gravel:10131082,bedrock:7039074,flagRed:14165535,gold:13805124,outline:3879984},m={uTime:{value:0},uSunDirView:{value:new d(0,1,0)},uSunDirWorld:{value:new d(-.32,.78,.54).normalize()},tAO:{value:null},uAOOn:{value:0},uAOIntensity:{value:3},uAORadius:{value:1},uAOMinPx:{value:12},uAOShape:{value:1},uGrainFlat:{value:1},uGrainTex:{value:.55},uMacroAmp:{value:.13},uMicroAmp:{value:.12},uHueAmp:{value:.5},uRimRough:{value:0},uEdgeAmp:{value:.2},uLightContrast:{value:1.2},uLCDirect:{value:1},uLCIndirect:{value:1},uLCSky:{value:new r(1,1,1)},uLCGround:{value:new r(1,1,1)},uHemiSkyL:{value:new r(1,1,1)},uHemiGndL:{value:new r(1,1,1)},uSkyCool:{value:1},uBounce:{value:.6},uSheen:{value:.07},uSheenK:{value:0},uContact:{value:1},uContactDirect:{value:.45},tSkyVis:{value:null},tSkyVisQ:{value:null},uSkyVisRect:{value:new l(0,0,1,1)},uSkyVisOn:{value:0},uSkyVis:{value:1},uSkyVisRef:{value:.6},uSkyVisK:{value:0},uBandSoft:{value:new d(.58,.8,1)}},h=new r(.82,.975,1.28);h.multiplyScalar(1/(.2126*h.r+.7152*h.g+.0722*h.b));function g(t){let n=new Uint8Array(t.length*4);t.forEach((e,t)=>{let r=Math.round(e*255);n.set([r,r,r,255],t*4)});let r=new s(n,t.length,1,e);return r.minFilter=r.magFilter=o,r.generateMipmaps=!1,r.needsUpdate=!0,r}var _={soft:g([.58,.8,1]),hard:g([.62,1]),four:g([.52,.7,.86,1])},v={soft:[.58,.8,1],hard:[.62,1],four:[.52,.7,.86,1]},y=0,b=e=>.2126*e.r+.7152*e.g+.0722*e.b;function x(e,t){let n=m.uLightContrast.value,r=b(e.color)*e.intensity,i=(.75*b(t.color)+.25*b(t.groundColor))*t.intensity,a=n>0&&i>1e-6?f.smoothstep(r/i,.4,1.4):0,o=.5*n*a;m.uLCIndirect.value=1-o,m.uLCDirect.value=r>1e-6?1+Math.min(2,o*i/r):1;let s=a*Math.min(1,n),c=s*m.uSkyCool.value;m.uLCSky.value.setRGB((1-o)*(1+(h.r-1)*c),(1-o)*(1+(h.g-1)*c),(1-o)*(1+(h.b-1)*c));let l=t.groundColor,u=b(l),d=m.uBounce.value*s;m.uLCGround.value.setRGB(1+d*u/Math.max(l.r,1e-4),1+d*u/Math.max(l.g,1e-4),1+d*u/Math.max(l.b,1e-4)),m.uHemiSkyL.value.copy(t.color).multiplyScalar(t.intensity),m.uHemiGndL.value.copy(t.groundColor).multiplyScalar(t.intensity),m.uSheenK.value=m.uSheen.value*s,m.uSkyVisK.value=m.uSkyVis.value*s;let p=.2*n*a;if(Math.abs(p-y)>.001||p===0&&y!==0){y=p;for(let e of Object.keys(_)){let t=v[e],n=_[e],r=n.image.data;t.forEach((n,i)=>{let a=t.length>1?1-i/(t.length-1):0,o=Math.max(0,n-p*a);r.fill(Math.round(o*255),i*4,i*4+3),e===`soft`&&m.uBandSoft.value.setComponent(i,Math.round(o*255)/255)}),n.needsUpdate=!0}}}var S=`
float tnH(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float tnN(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(tnH(i), tnH(i + vec3(1,0,0)), f.x), mix(tnH(i + vec3(0,1,0)), tnH(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(tnH(i + vec3(0,0,1)), tnH(i + vec3(1,0,1)), f.x), mix(tnH(i + vec3(0,1,1)), tnH(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,C=new Map,w=[];function T(e,t={}){return e.userData.nightLamp={color:t.color??16766106,intensity:t.intensity??1.6,halo:t.halo??1,pool:t.pool??1},e}function E(e=16777215,t={}){let n=t.cache===!1||t.map?null:JSON.stringify([e,t]);if(n&&C.has(n))return C.get(n);let i=new c({color:e,gradientMap:_[t.gradient||`soft`],emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,map:t.map||null,transparent:!!t.transparent,opacity:t.opacity??1,side:t.side??0,vertexColors:!!t.vertexColors});t.flatShading&&(i.flatShading=!0);let a={uSpec:{value:t.spec??0},uSpecPow:{value:t.specPow??60},uSpecColor:{value:new r(t.specColor??p.sunWarm)},uRim:{value:t.rim??.1},uRimColor:{value:new r(t.rimColor??p.skyHorizon)}},o={uRough:{value:(t.spec??0)>0?0:1},uGrain:{value:t.grain??(t.transparent||(t.emissive??0)!==0?0:1)}};return i.userData.toonUniforms=a,w.push(a),i.onBeforeCompile=e=>{Object.assign(e.uniforms,a,o,{uSunDirView:m.uSunDirView,tAO:m.tAO,uAOOn:m.uAOOn,uGrainFlat:m.uGrainFlat,uGrainTex:m.uGrainTex,uMacroAmp:m.uMacroAmp,uMicroAmp:m.uMicroAmp,uHueAmp:m.uHueAmp,uRimRough:m.uRimRough,uEdgeAmp:m.uEdgeAmp,uLCDirect:m.uLCDirect,uLCIndirect:m.uLCIndirect,uLCSky:m.uLCSky,uLCGround:m.uLCGround,uHemiSkyL:m.uHemiSkyL,uHemiGndL:m.uHemiGndL,uSheenK:m.uSheenK,uContact:m.uContact,uContactDirect:m.uContactDirect,tSkyVis:m.tSkyVis,tSkyVisQ:m.tSkyVisQ,uSkyVisRect:m.uSkyVisRect,uSkyVisOn:m.uSkyVisOn,uSkyVisRef:m.uSkyVisRef,uSkyVisK:m.uSkyVisK}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vToonW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
{ vec4 tw_ = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  tw_ = batchingMatrix * tw_;
#endif
#ifdef USE_INSTANCING
  tw_ = instanceMatrix * tw_;
#endif
  vToonW = (modelMatrix * tw_).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uSpec, uSpecPow, uRim; uniform vec3 uSpecColor, uRimColor, uSunDirView;
uniform sampler2D tAO; uniform float uAOOn, uRough, uGrain, uGrainFlat, uGrainTex, uMacroAmp, uMicroAmp, uHueAmp, uRimRough, uEdgeAmp, uLCDirect, uLCIndirect;
uniform vec3 uLCSky, uLCGround, uHemiSkyL, uHemiGndL; uniform float uSheenK, uContact, uContactDirect;
uniform sampler2D tSkyVis, tSkyVisQ; uniform vec4 uSkyVisRect; uniform float uSkyVisOn, uSkyVisRef, uSkyVisK;
varying vec3 vToonW;
${S}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
#ifdef USE_MAP
  float gk_ = uGrainTex * uGrain;
#else
  float gk_ = uGrainFlat * uGrain;
#endif
  if (gk_ > 0.0) {
    float fw_ = length(fwidth(vToonW)); // 一个像素对应的世界尺寸（米）
    float mf_ = 1.0 - smoothstep(1.5, 6.0, fw_);
    float mac_ = tnN(vToonW * 0.21) * 0.6 + tnN(vToonW * 0.57 + 13.7) * 0.4; // 约 5 m + 1.8 m
    float hue_ = tnN(vToonW * 0.12 + 31.0);                                    // 约 8 m 的冷暖漂移
    float gf_ = 1.0 - smoothstep(0.004, 0.014, fw_);                           // 颗粒：像素 > 约 1 cm 时淡出（防闪烁）
    float mic_ = gf_ > 0.0 ? tnN(vToonW * 37.0) * 0.55 + tnN(vToonW * 97.0 + 5.3) * 0.45 : 0.5; // 约 2.7 cm + 1 cm
    float L_ = 1.0 + gk_ * (uMacroAmp * (mac_ - 0.5) * mf_ + uMicroAmp * (mic_ - 0.5) * gf_);
    vec3 tint_ = mix(vec3(1.0), vec3(1.035, 1.0, 0.955), clamp((hue_ - 0.5) * 2.0 * uHueAmp * gk_ * mf_, -1.0, 1.0));
    diffuseColor.rgb *= L_ * tint_;
  }
}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
// 日照对比：直射 × uLCDirect；半球光按法线拆成天空 / 地面两半分别乘（天空压暗偏冷、地面反光补亮，见 SHARED 注释）
vec3 skyE_ = vec3(0.0);
{
  float hw_ = dot(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)) * 0.5 + 0.5;
  vec3 hs_ = uHemiSkyL * hw_, hg_ = uHemiGndL * (1.0 - hw_);
  reflectedLight.directDiffuse *= uLCDirect;
  // 天空可见度（world.ts）：取法线方向外 1.2 m 处（墙取墙前的地，自己这面墙不算遮挡）。下限 0.62：1871 这种整条行道树拱廊模型算得太暗（照片人行道很亮）
  float sv_ = 1.0, svK_ = 1.0;
  if (uSkyVisOn > 0.5 && uSkyVisK > 0.0) {
    vec3 nW_ = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
    vec2 q_ = vToonW.xz + nW_.xz * 1.2;
    vec2 uv_ = vec2((q_.x - uSkyVisRect.x) / uSkyVisRect.z, (uSkyVisRect.y - q_.y) / uSkyVisRect.w);
    if (uv_.x > 0.0 && uv_.y > 0.0 && uv_.x < 1.0 && uv_.y < 1.0) {
      vec4 sa_ = texture2D(tSkyVis, uv_), sq_ = texture2D(tSkyVisQ, uv_);
      vec4 w_ = max(vec4(nW_.x, -nW_.z, -nW_.x, nW_.z), 0.0); // 东 / 北 / 西 / 南
      float vt_ = mix(dot(sq_, vec4(0.25)), dot(sq_, w_) / max(dot(w_, vec4(1.0)), 1e-3), 1.0 - clamp(nW_.y, 0.0, 1.0));
      float ab_ = vToonW.y - sa_.r;                                     // 高出该处最高面多少（负 = 在树冠 / 雨棚底下）
      vt_ = 1.0 - (1.0 - vt_) * clamp(1.0 - ab_ / 15.0, 0.3, 1.0);      // 高处的墙越过对面的遮挡
      // 朝上的面（地面、台阶面）和树冠 / 雨棚底下的点用地面一层的模糊可见度（G）；墙用四象限
      float glw_ = max(smoothstep(0.4, 0.8, nW_.y), (1.0 - smoothstep(-1.2, -0.4, ab_)) * abs(nW_.y)); // 墙不走"冠下"分支（取样点落在壁柱上会误判）
      sv_ = sa_.r < -1e3 ? 1.0 : mix(vt_, sa_.g, glw_);
    }
    svK_ = clamp(mix(1.0, sv_ / uSkyVisRef, uSkyVisK), 0.62, 1.35);
  }
  vec3 kS_ = uLCSky * svK_, kG_ = 1.0 + (uLCGround - 1.0) * min(svK_, 1.0);
  reflectedLight.indirectDiffuse *= (hs_ * kS_ + hg_ * kG_) / max(hs_ + hg_, vec3(1e-5));
  skyE_ = hs_ * kS_ + hg_ * kG_; // 镜面反射映的是整个环境：上半天空、下半（被太阳照亮的）地面
  if (uAOOn > 4.5) { reflectedLight.directDiffuse = vec3(0.0); reflectedLight.indirectDiffuse = vec3(pow(sv_, 2.2)); } // 调试 5：天空可见度
}
float a_ = 1.0, ct_ = 1.0;
if (uAOOn > 0.5) {
  vec4 ao_ = texelFetch(tAO, ivec2(gl_FragCoord.xy), 0);
  bool own_ = abs(ao_.g - vViewPosition.z) < 0.03 * vViewPosition.z + 0.15;
  a_ = own_ ? ao_.r : 1.0;
  // 接触阴影（A = 近场遮蔽 0..1）：间接光全乘、直射光乘一部分（阴影贴图接不上的最后几厘米）
  ct_ = own_ ? 1.0 - uContact * ao_.a : 1.0;
  reflectedLight.indirectDiffuse *= a_ * ct_;
  reflectedLight.directDiffuse *= mix(1.0, ct_, uContactDirect);
  // 凸棱微亮：棱角不再是绝对锐利的 CG 直角（照片里石材、窗套、台阶前沿的倒角都接住一线光）
  if (own_ && ao_.b > 0.0) { float e_ = 1.0 + uEdgeAmp * ao_.b * uGrain; reflectedLight.directDiffuse *= e_; reflectedLight.indirectDiffuse *= e_; }
  if (uAOOn > 1.5 && uAOOn < 4.5) { reflectedLight.directDiffuse = vec3(0.0); reflectedLight.indirectDiffuse = uAOOn > 3.5 ? vec3(pow(ct_, 2.2)) : uAOOn > 2.5 ? vec3(pow(0.5 + 0.5 * ao_.b, 2.2)) : vec3(pow(a_, 2.2)); } // 调试：2 只看 AO，3 只看凸棱，4 只看接触阴影
}
// 天空镜面反射（与反照率无关，约 4–5%）：阴面的红砖 / 深色木头因此降饱和、带一点天色（1871 阴面砖 g/r 比渲染高得多）
if (uAOOn < 1.5) reflectedLight.indirectDiffuse += uSheenK * skyE_ * RECIPROCAL_PI * a_ * ct_;`).replace(`#include <opaque_fragment>`,`{
  vec3 V_ = normalize(vViewPosition);
  vec3 H_ = normalize(uSunDirView + V_);
  float sp_ = pow(max(dot(normal, H_), 0.0), uSpecPow);
  sp_ = smoothstep(0.45, 0.5, sp_) * uSpec;
  // 天光边缘光只留给有 spec 的玻璃 / 金属；砖、石、混凝土、草、树叶、木头一圈亮边是 CG 塑料光泽（照片里没有）
  float rim_ = smoothstep(0.66, 0.7, 1.0 - max(dot(normal, V_), 0.0)) * uRim * mix(1.0, uRimRough, uRough);
  outgoingLight += uSpecColor * sp_ + uRimColor * rim_;
}
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>`toonx`,n&&C.set(n,i),i}var D={uEnvTop:{value:new r(p.skyTop)},uEnvHor:{value:new r(p.skyHorizon)},uEnvK:{value:new r(1,1,1)}},O=new r(p.skyTop),k=new r(p.skyHorizon),A;function j(e){A===void 0&&(A=e.children.find(e=>e.material?.uniforms?.uTop)??null);let t=A?.material?.uniforms,n=D.uEnvTop.value,r=D.uEnvHor.value,i=D.uEnvK.value;A?.visible&&t?(n.copy(t.uTop.value),r.copy(t.uHor.value)):e.background?.isColor&&(r.copy(e.background),n.setRGB(r.r*O.r/k.r,r.g*O.g/k.g,r.b*O.b/k.b,a)),i.setRGB(Math.min(1.2,r.r/k.r),Math.min(1.2,r.g/k.g),Math.min(1.2,r.b/k.b),a)}var M=`
uniform vec3 uEnvTop, uEnvHor, uEnvK;
float gH1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
float gN1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(gH1(i), gH1(i + 1.0), f); }
float gH2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float gN2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gH2(i), gH2(i + vec2(1, 0)), f.x), mix(gH2(i + vec2(0, 1)), gH2(i + vec2(1, 1)), f.x), f.y); }
vec3 gEnv(vec3 R, float seed, float skyline, float bld) {
  float az = atan(R.z, R.x);
  // 对面的树冠 / 楼顶轮廓（随方位起伏）：sin 仰角 ≈ skyline ± 0.1
  float sk = skyline + 0.16 * (gN1(az * 2.3 + seed) - 0.5) + 0.07 * (gN1(az * 9.0 + seed * 3.1) - 0.5);
  float isSky = smoothstep(sk - 0.015, sk + 0.015, R.y);
  vec3 skyC = mix(uEnvHor, uEnvTop, smoothstep(-0.02, 0.5, R.y));
  // 云（BFD4 窗里映出的白云）：反射方向投到一块高处平面上取噪声；低角度淡出防闪烁
  vec2 cp = R.xz / max(R.y, 0.12) * 1.5 + vec2(seed, seed * 0.7);
  float cl = smoothstep(0.48, 0.8, gN2(cp) * 0.65 + gN2(cp * 2.9 + 4.0) * 0.35) * smoothstep(0.03, 0.22, R.y);
  skyC = mix(skyC, uEnvHor * 1.1, cl * 0.7);
  // 遮挡物：暗绿树冠为主，夹红褐 / 米色楼面；明暗随方位起伏（受光 / 背光的树）
  float bl = gN1(az * 4.0 + seed * 2.0 + 3.0);
  vec3 obC = mix(vec3(0.028, 0.048, 0.026), vec3(0.13, 0.075, 0.06), smoothstep(0.66, 0.78, bl) * bld);
  obC = mix(obC, vec3(0.30, 0.27, 0.22), smoothstep(0.8, 0.9, gN1(az * 6.5 + seed + 11.0)) * 0.6 * bld);
  obC *= 0.65 + 0.7 * gN1(az * 21.0 + seed * 5.0);
  vec3 grC = vec3(0.085, 0.087, 0.082); // 地面（铺装 / 草）
  vec3 low = mix(grC, obC, smoothstep(-0.08, 0.0, R.y)) * uEnvK;
  return mix(low, skyC, isSky);
}
`;function N(e={}){let t=new u({color:e.color??11125974,transparent:!0,opacity:e.opacity??.8,depthWrite:!1,side:2}),n=new r(e.color??11125974),i=.2126*n.r**(1/2.2)+.7152*n.g**(1/2.2)+.0722*n.b**(1/2.2),a={value:e.refl??f.clamp(.3+.7*f.smoothstep(i,.2,.72),0,1)};return t.onBeforeCompile=e=>{Object.assign(e.uniforms,D,{uGRefl:a}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGW, vGN; varying float vGId;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 gw_ = vec4(transformed, 1.0); vec3 gn_ = normal;
#ifdef USE_INSTANCING
  gw_ = instanceMatrix * gw_; gn_ = mat3(instanceMatrix) * gn_;
  vGId = fract(sin(dot(instanceMatrix[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453); // 实例化窗扇：每扇一个随机数
#else
  vGId = -1.0;
#endif
  vGW = (modelMatrix * gw_).xyz; vGN = mat3(modelMatrix) * gn_; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGRefl; varying vec3 vGW, vGN; varying float vGId;
${M}`).replace(`#include <opaque_fragment>`,`{
  vec3 V_ = normalize(cameraPosition - vGW);
  vec3 N_ = normalize(vGN);
  if (dot(N_, V_) < 0.0) N_ = -N_;
  vec3 T_ = abs(N_.y) < 0.9 ? normalize(cross(vec3(0.0, 1.0, 0.0), N_)) : vec3(1.0, 0.0, 0.0);
  vec3 B_ = normalize(cross(N_, T_));
  vec2 fc_ = vec2(dot(vGW, T_), dot(vGW, B_)); // 立面内坐标（米）
  // 每扇窗略有不同的倾角（开启扇、玻璃不平）→ 相邻窗映到的东西不同。实例化窗扇按扇取随机；合并几何按约 2m 尺度平滑变化
  float i1_ = vGId >= 0.0 ? vGId : gN2(fc_ * vec2(0.55, 0.42));
  float i2_ = vGId >= 0.0 ? fract(vGId * 7.13 + 0.37) : gN2(fc_ * vec2(0.47, 0.6) + 17.3);
  vec3 Np_ = normalize(N_ + T_ * (i1_ - 0.5) * 0.2 + B_ * (i2_ - 0.5) * 0.12);
  vec3 R_ = reflect(-V_, Np_);
  float ndv_ = clamp(dot(Np_, V_), 0.0, 1.0);
  vec3 env_ = gEnv(R_, dot(vGW.xz, vec2(0.031, 0.023)), 0.2, 1.0);
  // 反射比例：正看约一半，斜看趋近全反射（1871 掠射几乎看不到室内）
  // 每扇窗反射多少也不同（有的扇后是亮窗帘 / 开着、有的正好映到暗处）→ 局部透出室内的暗（不整片发黑）
  float k_ = clamp(uGRefl * mix(0.42, 1.0, pow(1.0 - ndv_, 1.3)) * mix(0.65, 1.12, i1_), 0.0, 1.0);
  // 本体 / 室内：模块色（含 daylight 缩放、贴图），各窗室内明暗不同
  vec3 body_ = diffuseColor.rgb * mix(0.22, 0.55, i2_);
  // 从下往上看的水平玻璃（雨棚，BD64 / A3A1）：主要是透过它看到的天空（浅青白），反射的是地面、很弱
  float up_ = smoothstep(0.5, 0.8, -N_.y);
  k_ *= 1.0 - 0.75 * up_;
  body_ = mix(body_, diffuseColor.rgb, up_);
  // 叠在身后室内几何（模块按 opacity 让它透出 T = 1 − opacity）之上：反射 k + 本体 (1−k)(1−T) + 室内 (1−k)T
  float tr_ = (1.0 - k_) * (1.0 - opacity);
  diffuseColor.a = 1.0 - tr_;
  outgoingLight = (env_ * k_ + body_ * (1.0 - k_) * opacity) / max(diffuseColor.a, 1e-3);
}
#include <opaque_fragment>`)},t.onBeforeRender=(e,t)=>j(t),t.customProgramCacheKey=()=>`glassx`,t}function P(e,t=1.5){let n=new u({color:new r(e).multiplyScalar(t)});return n.userData.glow=!0,n}function F(e,r,a,s={}){let c=document.createElement(`canvas`);c.width=e,c.height=r,a(c.getContext(`2d`),e,r);let l=new t(c);return l.colorSpace=n,l.anisotropy=8,s.repeat&&(l.wrapS=l.wrapT=i,l.repeat.set(...s.repeat)),s.nearest&&(l.magFilter=o),l}function I(e){return e.traverse(e=>{e.layers.set(1)}),e}function L(e,t=!0,n=!0){return e.traverse(e=>{e.isMesh&&(e.castShadow=t,e.receiveShadow=n)}),e}export{F as a,T as c,E as d,j as f,w as i,I as l,p as m,M as n,N as o,x as p,m as r,P as s,D as t,L as u};