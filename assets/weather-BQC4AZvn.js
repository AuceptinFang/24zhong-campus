import{Dr as e,E as t,Fr as n,Lt as r,Rn as i,U as a,Wn as o,Yt as s,do as c,ea as l,io as u,j as ee,no as te,or as ne,ro as d,ta as f}from"./three.core-Dp-eO7LC.js";import{n as p,t as re}from"./Pass-CKpvEJMp.js";import{t as ie}from"./ShaderPass-Kp0xVpu0.js";import{r as m}from"./materials-DS33wOat.js";import{n as ae,r as h,t as oe}from"./season-lRMzwnwe.js";var se={amount:.8,wet:.75,trample:.7,thresh:.5,noiseScale:.12,color:`#eef3fb`,occlusion:!0,density:1,flakeSize:.06,fallSpeed:1.2,wind:.6,windDir:60,overcast:.85,haze:.6},g=9e4,_=[24,48,96,192,384,768],ce=class extends p{scene;camera;constructor(e,t){super(),this.scene=e,this.camera=t,this.needsSwap=!1}render(e,t,n){let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.renderToScreen?null:n),e.render(this.scene,this.camera),e.autoClear=r}},le=`
#define RECIP_PI 0.3183098862
uniform sampler2D tDiffuse, tNormal, tDepth, tHeight, tClass, tClassBlur;
uniform sampler2DShadow tShadow;
uniform mat4 uProjInv, uViewInv, uShadowMat;
uniform vec4 uHeightRect; // minX, maxZ, sizeX, sizeZ
uniform vec2 uRes;
uniform float uHeightTexel, uAmount, uThresh, uNoiseScale, uOcclusion, uHasMaps, uHasShadow, uShadowBias, uShadowIntensity, uDebug;
uniform float uWet, uTrample, uHaze, uFocus;
uniform vec3 uSnowColor, uSunDir, uSunColor, uHemiSky, uHemiGround, uHazeColor;
uniform vec3 uBands, uLCSky, uLCGround; uniform float uLCDirect; // 跟随日照对比（materials.ts updateLightContrast）：toon 软档色阶、直射 / 天空 / 地面反光乘数
uniform sampler2D tAO; uniform float uAOOn; // 质感：world.ts 的环境光遮蔽（只乘半球光项，与 toon 材质一致；否则雪地没有 AO、和周围脱节）
varying vec2 vUv;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s / 0.9375; }
// 脚印：0.42 m 一格，每格按密度随机放一个约 0.28 × 0.11 m 的椭圆（随机朝向），返回凹印程度
float prints(vec2 p, float dens) {
  vec2 c = floor(p / 0.42); float best = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 cc = c + vec2(float(i), float(j));
    if (hash(cc) > dens) continue;
    vec2 dd = p - (cc + vec2(hash(cc + 13.7), hash(cc + 41.3))) * 0.42;
    float a = hash(cc + 7.1) * 6.2832, ca = cos(a), sa = sin(a);
    dd = vec2(ca * dd.x - sa * dd.y, sa * dd.x + ca * dd.y);
    best = max(best, 1.0 - smoothstep(0.6, 1.0, length(dd / vec2(0.14, 0.055))));
  }
  return best;
}
float topAt(vec2 uv) { vec4 h = texture2D(tHeight, uv); return h.a > 0.01 ? h.r / h.a : -1e4; }
// 水面（高度图 g 通道 = 1）：水面以下（池底）不积雪
bool underWater(vec2 uv, float y) { vec4 h = texture2D(tHeight, uv); return h.a > 0.01 && h.g / h.a > 0.5 && y < h.r / h.a + 0.05; }
vec3 posAt(vec2 uv) {
  vec4 vp = uProjInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).r * 2.0 - 1.0, 1.0);
  return (uViewInv * vec4(vp.xyz / vp.w, 1.0)).xyz;
}
vec3 wxHaze(vec3 c, float hz) { return mix(c, uHazeColor, hz); }
void main() {
  vec4 base = texture2D(tDiffuse, vUv);
  gl_FragColor = base;
  float d = texture2D(tDepth, vUv).r;
  vec3 wp = posAt(vUv);
  float pxm = length(fwidth(wp.xz)); // 本像素覆盖的地面尺寸（米）：在任何提前 return 之前求导
  float px3 = length(fwidth(wp)); // 本像素覆盖的表面尺寸（米，含竖向：树冠侧面用）
  if (d >= 0.99999) return;
  // 雪雾（默认光照；时间模式 uHaze = 0）：观察点以外按距离混进灰白天色（DEE0 / 6537 远处楼、树发白）。
  // 从 1.2 × 观察点距离起算 → 全景俯视时模型本身不被冲淡，人眼机位的远景才淡
  float dist = length(wp - (uViewInv * vec4(0.0, 0.0, 0.0, 1.0)).xyz);
  float hz = uHaze * (1.0 - exp(-max(dist - 1.2 * uFocus, 0.0) / 260.0));
  gl_FragColor = vec4(wxHaze(base.rgb, hz), base.a);
  // 法线由深度重建（相邻像素世界坐标叉乘，取深度差小的一侧避免轮廓处跨物体）：
  // 有些模块的屋面顶点法线不可靠（描边预渲染里坡屋面读成水平朝向），几何面法线更稳
  vec2 px = 1.0 / uRes;
  vec3 pr = posAt(vUv + vec2(px.x, 0.0)), pl = posAt(vUv - vec2(px.x, 0.0)), pu = posAt(vUv + vec2(0.0, px.y)), pd = posAt(vUv - vec2(0.0, px.y));
  vec3 dx = length(pr - wp) < length(wp - pl) ? pr - wp : wp - pl;
  vec3 dy = length(pu - wp) < length(wp - pd) ? pu - wp : wp - pd;
  vec3 nW = normalize(cross(dx, dy));
  if (uDebug > 1.5 && uDebug < 2.5) { gl_FragColor = vec4(nW * 0.5 + 0.5, 1.0); return; } // 调试 2：世界法线
  vec2 huv = vec2((wp.x - uHeightRect.x) / uHeightRect.z, (uHeightRect.y - wp.z) / uHeightRect.w);
  bool inMap = uHasMaps > 0.5 && huv.x > 0.0 && huv.x < 1.0 && huv.y > 0.0 && huv.y < 1.0;
  // 地表类别（正上方类别图）：R 草坪 / 土 / 植物（树冠、造型松、绿篱）/ 绿色金属屋面，G 铺装，B 跑道等彩色硬地，
  // 其余 = 灰色屋面、墙顶、长凳、人造草球场等；A = 走道
  vec3 k = vec3(0.0);
  float interior = 0.0, corridor = 0.0;
  if (inMap) {
    vec4 k4 = texture2D(tClass, huv);
    k = k4.rgb;
    vec4 kb = texture2D(tClassBlur, huv);
    // 离铺装边缘 ≳ 0.5 m 起算"内部"（周围 σ ≈ 0.7 m 内等高硬地占比）：1DEC 甬道两边各留约 1 m 白边，中间踩开
    interior = smoothstep(0.78, 0.97, kb.r) * (k.g + k.b);
    // 窄的走道（1.5–6 m 外就不是等高硬地了：甬道、园路）路心整条踩开
    corridor = (1.0 - smoothstep(0.62, 0.88, kb.g)) * smoothstep(0.3, 0.7, k4.a);
  }
  float ko = clamp(1.0 - k.r - k.g - k.b, 0.0, 1.0);
  // 朝上程度。植物表面毛糙、金属屋面雪挂得住：R 类且本像素本身是绿色时阈值低 0.2（DEE0 造型松每层云片顶、修剪绿篱顶都是厚雪帽）；
  // 只看类别图不够：挨着草坪的石头立面（6537 长凳路缘、石碑座）在正上方看是草坪，会被误判
  bool green = base.g > 1.15 * base.r && base.g > 1.05 * base.b;
  float th = uThresh - (green ? 0.2 * k.r : 0.0);
  float up = smoothstep(th, mix(th, 1.0, 0.3), nW.y);
  vec3 dbgUp = vec3(up, 0.0, 0.0);
  float t0 = inMap ? topAt(huv) : -1e4;
  // 顶面（本点就是从正上方看到的那个面，|最高点 − 本点| < 0.1 m）：坡度改用高度图求（0.25 m 一格，金属屋面的立边咬口、
  // 台阶踢面都被抹平）。960F / 740E 坡屋面整片白，不再一道道绿立边。
  // 只在"坡度连续"处用（两侧坡度差 < 0.15 m）：池沿、绿篱、墙顶、屋脊、檐口这类台坎边上不用，否则竖面顶上出一排锯齿白
  if (inMap && up < 1.0 && abs(t0 - wp.y) < 0.1) {
    float e = uHeightTexel * 1.5;
    vec2 ox = vec2(e / uHeightRect.z, 0.0), oy = vec2(0.0, e / uHeightRect.w);
    float a1 = topAt(huv + ox) - t0, a0 = t0 - topAt(huv - ox), b1 = topAt(huv + oy) - t0, b0 = t0 - topAt(huv - oy);
    // 还要与两倍跨度的坡度一致（差 < 0.15）：斜砌的石头立面（6537 长凳路缘、石碑座）在高度图上是一道很窄的陡坎，
    // 跨在格子中间时近处两侧差不多，但放宽一倍就看出是台坎
    float wx = (topAt(huv + 2.0 * ox) - topAt(huv - 2.0 * ox)) / 4.0, wz = (topAt(huv + 2.0 * oy) - topAt(huv - 2.0 * oy)) / 4.0;
    if (abs(a1 - a0) < 0.15 && abs(b1 - b0) < 0.15 && abs(0.5 * (a1 + a0) - wx) < 0.15 * e && abs(0.5 * (b1 + b0) - wz) < 0.15 * e) {
      float gx = 0.5 * (a1 + a0), gz = 0.5 * (b1 + b0);
      up = max(up, smoothstep(th, mix(th, 1.0, 0.3), e / sqrt(e * e + gx * gx + gz * gz)));
      dbgUp.g = up;
    }
  }
  // 小立面与雪帽：在高度图上沿法线往里 / 往外各取 0.3 m。
  // ① 里外高差 < 0.17 m（路缘、台阶踢面约 0.15）、本点夹在两者之间 → 被雪埋平；喷泉池沿、长凳路缘（6537）、墙这类高的立面不算
  // ② 植物（里侧是 R 类）的侧面，离顶 0.15 m 以内 → 雪帽的厚度（DEE0 绿篱侧看是一圈白帽）
  // 栏杆、灯杆这类比高度图像素还细、高度图里没记上的东西，里侧顶面远低于本点，都不算
  // （里侧取 0.15 / 0.3 / 0.6 m 三点的最高者、外侧取 0.3 / 0.6 m 的较低者：比单点稳，不随高度图格子跳 → 雪帽下沿是一条直线，不是锯齿；
  //  0.15 m 那点抓住薄的路缘石顶，免得把"路缘后面矮草坪 − 路面"误当成小台阶）
  if (inMap && up < 1.0 && nW.y > -0.2 && abs(t0 - wp.y) < 0.6) {
    vec2 nh = normalize(nW.xz + vec2(1e-5)) * 0.3 / uHeightRect.zw * vec2(1.0, -1.0);
    float tin = max(max(topAt(huv - 0.5 * nh), topAt(huv - nh)), topAt(huv - 2.0 * nh)), tout = min(topAt(huv + nh), topAt(huv + 2.0 * nh));
    bool small = tin - tout < 0.17 && tin - wp.y > -0.08 && wp.y - tout > -0.08;
    // （雪帽只给本身是绿色的立面：长凳路缘、石座这类挨着草坪的石头立面不算）
    bool cap = green && tin - wp.y > -0.05 && tin - wp.y < 0.15 && texture2D(tClass, huv - nh).r > 0.5;
    if (small || cap) up = 1.0;
    dbgUp.b = small ? 1.0 : (cap ? 0.5 : 0.0);
  }
  if (uDebug > 4.5) { gl_FragColor = vec4(dbgUp, 1.0); return; } // 调试 5：R 深度法线朝上、G 顶面（高度图坡度）、B 小立面埋平（1）/ 雪帽（0.5）
  if (up <= 0.0) return;
  if (uDebug > 2.5 && uDebug < 3.5) { gl_FragColor = vec4(k.r + 0.5 * corridor * interior, k.g + k.b, interior, 1.0); return; } // 调试 3：R 草坪（+ 走道）、G 硬地、B 铺装内部
  // 各类地表的积雪量：草坪最先白透（DEE0 / 6537 雪中草坪全白），屋面 / 墙顶等其次；铺装、跑道踩过 / 地温高，先露出（740E 跑道、1DEC 路心）
  float aEff = uAmount + 0.28 * k.r + 0.12 * ko - 0.06 * k.b - 0.06 * k.g;
  // 大斑块（成片的积雪 / 露地）+ 细碎纹；积雪量映射到噪声分位（fbm 大多落在 0.3–0.7）：≥ 1 全白、0.5 约一半、0 无
  // （积雪量 ≥ 1 时阈值低于噪声下限 → 必定全白，不算噪声：雪中的草坪、屋面大多走这里）
  float cov = 1.0;
  if (aEff < 1.0) {
    float n = fbm(wp.xz * uNoiseScale) * 0.75 + fbm(wp.xz * uNoiseScale * 7.0 + 31.0) * 0.25;
    float thr = mix(0.85, 0.15, clamp(aEff, 0.0, 1.0));
    cov = smoothstep(thr - 0.06, thr + 0.06, n * 0.9 + 0.1 * up);
  }
  // 踩踏（只在硬地上算）。照片：窄走道的路心踩开一条（1DEC）；大片硬地是连续的白，只有零星浅灰脚印坑（960F、DEE0）。
  // （原先大片硬地上还按噪声等值线画"弯曲踩踏带"：哪里有人走没有依据，俯看成一圈圈、一道道露出湿路面的乱线，用户指出后去掉）
  // 路心：细噪声（约 0.2 m 一团）按踩踏强度取阈值 → 重踩露出湿路面、残留点点薄雪（1DEC 路心）。
  // 像素比 0.2 m 还大的远处：细噪声换成期望值（不闪、也省掉逐像素噪声）
  float dent = 0.0;
  if (k.g + k.b > 0.01) {
    float far = smoothstep(0.05, 0.2, pxm);
    float tr = uTrample * interior * corridor;
    if (uDebug > 3.5) { gl_FragColor = vec4(tr, 0.0, corridor, 1.0); return; } // 调试 4：R 踩踏强度、B 走道
    float tt = 0.85 - 0.75 * tr;
    float heavy = smoothstep(tt - 0.17, tt + 0.17, 0.5);
    if (far < 0.999 && tr > 0.02) heavy = mix(smoothstep(tt - 0.05, tt + 0.05, fbm(wp.xz * vec2(4.6, 5.3) + 9.0)), heavy, far);
    cov *= 1.0 - heavy * smoothstep(0.03, 0.15, tr);
    // 脚印：真实大小约 0.28 × 0.11 m，雪中新踩的是浅灰的凹印（不是露出深色湿地）。走道上多、别处零星；远处不画
    if (far < 0.999) {
      float dens = uTrample * (0.3 + 0.6 * corridor) * interior;
      if (dens > 0.0) dent = prints(wp.xz, min(dens, 0.8)) * (1.0 - far);
    }
  }
  float occ = 0.0;
  if (inMap) {
    if (underWater(huv, wp.y)) return;
    if (uOcclusion > 0.5) {
      // 5 点间距 0.6 格（原 1.5 格）：遮挡收紧到冠的投影内，灌木 / 常绿树脚下不再扩出一圈露地（DEE0 近景球形灌木下的亮绿环）
      vec2 o = vec2(uHeightTexel * 0.6) / uHeightRect.zw;
      float y = wp.y + 0.35;
      occ = (step(y, topAt(huv)) + step(y, topAt(huv + vec2(o.x, 0.0))) + step(y, topAt(huv - vec2(o.x, 0.0)))
           + step(y, topAt(huv + vec2(0.0, o.y))) + step(y, topAt(huv - vec2(0.0, o.y)))) / 5.0;
    }
  }
  float m = up * cov * (1.0 - occ);
  // 叶类（常绿树枝层、球形灌木、绿篱等暗绿植物；按"绿 + 反照率低"认，绿色金属屋面、草坪亮得多不算）：
  // 照片（6537、DEE0、1DEC）雪松的雪是沿枝层上沿一道道白条、下面透出深绿，球形灌木是随叶面起伏的薄撒雪 →
  // 斜面上的雪用横向条纹 + 细碎点打碎、最多盖 90%；平顶（朝上 > 0.95，绿篱顶）仍是成片白帽。远处条纹换成平均覆盖（不闪）
  float albL = dot(base.rgb, vec3(0.2126, 0.7152, 0.0722)) * 3.14159 / max(dot(uSunColor * 0.8 + uHemiSky, vec3(0.2126, 0.7152, 0.0722)), 1e-5);
  bool foliage = green && albL < 0.1;
  if (foliage && m > 0.002) {
    float flatW = smoothstep(0.93, 0.98, nW.y);
    float st = vnoise(vec2(wp.y * 9.0 + 2.0 * vnoise(wp.xz * 1.7), (wp.x + wp.z) * 2.2));
    float sp = vnoise(wp.xz * 7.0 + wp.y * 3.0);
    float bk = mix(smoothstep(0.36, 0.62, 0.6 * st + 0.4 * sp + 0.35 * (nW.y - 0.6)), 0.55, smoothstep(0.03, 0.12, px3));
    m *= mix(0.9 * bk, 1.0, flatW);
  }
  // 露出的草坪（灌木 / 常绿树冠下、积雪量拉低时）：冬季枯草 —— 降饱和、偏黄褐、压暗（照片里灌木脚下没有亮绿环）
  float dg = (green && !foliage) ? 0.85 * clamp(k.r, 0.0, 1.0) : 0.0;
  // 湿：露出的铺装 / 跑道（草地略带）变深变灰；屋檐下（上方有遮挡）是干的
  float wet = uWet * (k.g + 0.6 * k.b + 0.25 * k.r) * up * (1.0 - occ) * smoothstep(0.0, 0.15, uAmount);
  if (uDebug > 0.5 && uDebug < 1.5) { gl_FragColor = vec4(up, cov, occ, 1.0); return; } // 调试 1：R 朝上、G 噪声覆盖、B 上方遮挡
  if (m <= 0.002 && wet <= 0.002 && dg <= 0.002) return;
  vec3 col = base.rgb;
  col = mix(col, dot(col, vec3(0.2126, 0.7152, 0.0722)) * vec3(1.15, 0.98, 0.62) * 0.78, dg);
  // 湿路面：去一半饱和度、压暗到约 0.47（1DEC 路心湿石 sRGB 约 95–110，干石约 150–160 → 线性约一半、偏冷灰）
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, mix(vec3(l), col, 0.5) * vec3(0.45, 0.47, 0.5), wet);
  // 雪的光照：与 MeshToonMaterial 同一套（漫反射 albedo/π ×（三阶色阶 × 平行光 × 阴影 + 半球光））
  float g = dot(nW, uSunDir) * 0.5 + 0.5;
  float grad = g < 1.0 / 3.0 ? uBands.x : (g < 2.0 / 3.0 ? uBands.y : uBands.z);
  float sh = 1.0;
  if (uHasShadow > 0.5) {
    vec4 sc = uShadowMat * vec4(wp + nW * 0.05, 1.0); sc.xyz /= sc.w; sc.z += uShadowBias;
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) sh = texture(tShadow, sc.xyz);
    sh = mix(1.0, sh, uShadowIntensity);
  }
  float ao = uAOOn > 0.5 ? texelFetch(tAO, ivec2(gl_FragCoord.xy), 0).r : 1.0;
  vec3 snow = uSnowColor * RECIP_PI * (uSunColor * grad * sh * uLCDirect + mix(uHemiGround * uLCGround, uHemiSky * uLCSky, nW.y * 0.5 + 0.5) * ao);
  snow *= 1.0 - 0.3 * dent * vec3(1.0, 0.97, 0.92); // 脚印凹里背光、略偏冷：浅灰
  // alpha 带出积雪量（1 − 0.5·m）：下雪时换上的描边着色器据此减弱雪面上的法线描边（金属屋面立边、屋脊、台阶线被雪埋住）
  gl_FragColor = vec4(wxHaze(mix(col, snow, m), hz), 1.0 - 0.5 * m);
}`,ue=`
attribute vec4 aSeed;
uniform float uTime, uS, uSize, uSpeed, uScaleProj;
uniform vec3 uCenter, uWind;
varying float vAlpha, vZ;
void main() {
  vec3 p = aSeed.xyz * uS + uWind * uTime;
  p.y -= uSpeed * (0.7 + 0.6 * aSeed.w) * uTime;
  p.x += sin(uTime * (0.8 + aSeed.w) + aSeed.w * 30.0) * uS * 0.004;
  p.z += cos(uTime * (0.7 + aSeed.w * 0.8) + aSeed.w * 17.0) * uS * 0.004;
  vec3 wp = uCenter + (mod(p - uCenter + 0.5 * uS, uS) - 0.5 * uS);
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  vZ = -mv.z;
  float px = uSize * (0.6 + 0.8 * aSeed.w) * uScaleProj / max(-mv.z, 0.01);
  gl_PointSize = clamp(px, 0.0, 36.0);
  vec3 q = abs(wp - uCenter) / (0.5 * uS);
  vAlpha = (1.0 - smoothstep(0.8, 1.0, max(q.x, max(q.y, q.z)))) * smoothstep(uS * 0.01, uS * 0.05, -mv.z) * smoothstep(0.6, 1.6, px);
}`,de=`
uniform sampler2D tDepth; uniform vec2 uRes; uniform float uNear, uFar; uniform vec3 uColor;
varying float vAlpha, vZ;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; float r2 = dot(q, q); if (r2 > 1.0 || vAlpha <= 0.0) discard;
  float d = texture2D(tDepth, gl_FragCoord.xy / uRes).r;
  if (d < 0.99999) { float z = d * 2.0 - 1.0; if (vZ > 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear))) discard; }
  float a = 1.0 - r2; a *= a;
  gl_FragColor = vec4(uColor, a * vAlpha * 0.9);
}`;function v(p,v){let{scene:y,camera:b,renderer:x,composer:S,sun:C,hemi:w}=p,T={...se},E=!1,D=2048,O=new c(D,D,{type:s,minFilter:i,magFilter:i,depthBuffer:!0}),k=new u(0,0,1,1),fe=.3,A=!1;ae(()=>{A=!1});let j=new f({side:2,vertexShader:`varying float vY; void main(){ vec4 w = vec4(position, 1.0);
#ifdef USE_INSTANCING
      w = instanceMatrix * w;
#endif
      w = modelMatrix * w; vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying float vY; uniform float uWater; void main(){ gl_FragColor = vec4(vY, uWater, 0.0, 1.0); }`,uniforms:{uWater:{value:0}}}),pe=j.clone();pe.uniforms.uWater.value=1;let me=new c(512,512,{type:s,minFilter:i,magFilter:i,depthBuffer:!0}),M=new c(D,D,{minFilter:i,magFilter:i,depthBuffer:!0}),N=new c(D/2,D/2,{minFilter:i,magFilter:i,depthBuffer:!1}),he=/lawn|turf|soil|grass|bed\b/i,ge=/asphalt|plaza|paving|pave\b|paver|pavpad/i,_e=/outside|plinth|field/i,ve=/(^|\/)path(\/|$)|walktile|crazy|pergola_walk|tactile|paver/i,ye={tGround:{value:me.texture},uRect:{value:k}},P=new Map;function F(e,t,n){let r=`${e.uuid}:${t}:${n}`,i=P.get(r);if(i)return i;let a=e;i=new ne({map:a.map??null,vertexColors:!!a.vertexColors,alphaTest:a.alphaTest||0,side:2,polygonOffset:!!a.polygonOffset,polygonOffsetFactor:a.polygonOffsetFactor??0,polygonOffsetUnits:a.polygonOffsetUnits??0}),a.color&&i.color.copy(a.color);let o={value:t},s={value:n};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,ye,{uKind:o,uWalk:s}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 w_ = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  w_ = batchingMatrix * w_;
#endif
#ifdef USE_INSTANCING
  w_ = instanceMatrix * w_;
#endif
  vWP = (modelMatrix * w_).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tGround; uniform vec4 uRect; uniform float uKind, uWalk; varying vec3 vWP;
vec3 wxHsv(vec3 c) { vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g)); vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y); return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1e-10)), d / (q.x + 1e-10), q.x); }`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
{ vec2 guv = vec2((vWP.x - uRect.x) / uRect.z, (uRect.y - vWP.z) / uRect.w);
  vec4 gh = texture2D(tGround, guv);
  float elev = gh.a > 0.01 ? vWP.y - gh.r / gh.a : 0.0;
  vec3 hsv = wxHsv(pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.0 / 2.2)));
  float h = hsv.x * 360.0, s = hsv.y;
  vec3 k = vec3(0.0, 1.0, 0.0);
  if (uKind > 2.5) k = vec3(0.0);
  else if (uKind > 1.5) k = vec3(0.0, 1.0, 0.0);
  else if (uKind > 0.5) k = vec3(1.0, 0.0, 0.0);
  else if (elev > 1.2) k = (h > 65.0 && h < 175.0 && s > 0.18) ? vec3(1.0, 0.0, 0.0) : vec3(0.0);
  else if (h > 65.0 && h < 175.0 && s > 0.18) k = vec3(1.0, 0.0, 0.0);
  else if ((h > 185.0 && h < 255.0 && s > 0.3) || ((h < 25.0 || h > 335.0) && s > 0.5)) k = vec3(0.0, 0.0, 1.0);
  gl_FragColor = vec4(k, (k.g + k.b) * uWalk); }`)},i.customProgramCacheKey=()=>`wxclass`,P.set(r,i),i}let I=new f({uniforms:{tClass:{value:M.texture},tHeight:{value:O.texture},uStep:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D tClass, tHeight; uniform float uStep; varying vec2 vUv;
      float hAt(vec2 uv) { vec4 h = texture2D(tHeight, uv); return h.a > 0.01 ? h.r / h.a : -1e4; }
      float hardAt(vec2 uv) { vec4 k = texture2D(tClass, uv); return k.g + k.b; }
      void main(){
        float hc = hAt(vUv), s = hardAt(vUv), ws = 1.0, sb = 0.0;
        for (int r = 1; r <= 4; r++) for (int a = 0; a < 12; a++) {
          float ang = (float(a) + 0.5 * float(r)) * 0.5235988;
          vec2 dir = vec2(cos(ang), sin(ang)) * uStep;
          vec2 uv = vUv + dir * float(r);
          float w = exp(-float(r * r) * 0.125);
          s += w * hardAt(uv) * step(abs(hAt(uv) - hc), 0.25); ws += w;
          uv = vUv + dir * float(r) * 4.3;
          sb += hardAt(uv) * step(abs(hAt(uv) - hc), 0.25);
        }
        gl_FragColor = vec4(s / ws, sb / 48.0, 0.0, 1.0); }`,depthTest:!1,depthWrite:!1}),be=new re(I);function L(){let n=x.getRenderTarget(),r=x.getClearColor(new a),i=x.getClearAlpha(),o=y.background,s=x.shadowMap.autoUpdate,c=x.autoClear,l=[];y.traverseVisible(e=>{(e.userData.noSnowShelter===!0||e.layers.isEnabled(0)&&(e.isLine||e.isPoints||e.isSprite))&&l.push(e)});for(let e of l)e.visible=!1;let u=[];try{let n=new t,r=new t;y.traverseVisible(e=>{e.isMesh&&e.layers.isEnabled(0)&&!e.name.startsWith(`tod_`)&&e!==p.sky&&(r.setFromObject(e),isFinite(r.min.x)&&r.max.x-r.min.x<2e3&&n.union(r))});let i=n.getSize(new d),a=n.getCenter(new d),o=Math.max(i.x,i.z)/2+2,s=new e(-o,o,o,-o,1,i.y+40);s.position.set(a.x,n.max.y+20,a.z),s.up.set(0,0,-1),s.lookAt(a.x,n.min.y,a.z),s.updateMatrixWorld(),s.layers.set(0),k.set(a.x-o,a.z+o,2*o,2*o),fe=2*o/D,y.background=null,y.overrideMaterial=j,x.shadowMap.autoUpdate=!1,x.setRenderTarget(O),x.setClearColor(0,0),x.clear(),x.render(y,s),y.overrideMaterial=null;let c=[];y.traverse(e=>{let t=e,n=t.material;t.isMesh&&!e.layers.isEnabled(0)&&n?.isMeshToonMaterial&&n.transparent&&!n.map&&n.opacity>=.8&&n.opacity<.999&&c.push(t)}),s.layers.enableAll(),x.autoClear=!1;for(let e of c){let t=e.material;e.material=pe,x.render(e,s),e.material=t}s.layers.set(0),x.setRenderTarget(me),x.clear();let l=y.getObjectByName(`terrain`);if(l?.visible){l.traverse(e=>{let t=e;t.isMesh&&(u.push([t,t.material]),t.material=j)}),x.render(l,s);for(let[e,t]of u)e.material=t;u.length=0}y.traverseVisible(e=>{let t=e;if(!t.isMesh||!e.layers.isEnabled(0))return;let n=``;for(let t=e;t&&t!==y;t=t.parent)n+=t.name+`/`;let r=_e.test(n)?3:he.test(n)?1:ge.test(n)?2:0,i=+!!ve.test(n);u.push([t,t.material]),t.material=Array.isArray(t.material)?t.material.map(e=>F(e,r,i)):F(t.material,r,i)}),x.setRenderTarget(M),x.clear(),x.render(y,s);for(let[e,t]of u)e.material=t;u.length=0,I.uniforms.uStep.value=.35/(2*o),x.setRenderTarget(N),be.render(x),A=!0}finally{for(let[e,t]of u)e.material=t;for(let e of l)e.visible=!0;x.autoClear=c,x.setRenderTarget(n),x.setClearColor(r,i),x.shadowMap.autoUpdate=s,y.overrideMaterial=null,y.background=o}}let R=new ie({uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tHeight:{value:null},tClass:{value:null},tClassBlur:{value:null},tShadow:{value:null},uProjInv:{value:b.projectionMatrixInverse},uViewInv:{value:b.matrixWorld},uShadowMat:{value:C.shadow.matrix},uHeightRect:{value:k},uHeightTexel:{value:.3},uAmount:{value:T.amount},uThresh:{value:T.thresh},uNoiseScale:{value:T.noiseScale},uOcclusion:{value:1},uHasMaps:{value:0},uWet:{value:T.wet},uTrample:{value:T.trample},uHaze:{value:0},uFocus:{value:50},uHazeColor:{value:new a},uHasShadow:{value:0},uShadowBias:{value:C.shadow.bias},uShadowIntensity:{value:1},uDebug:{value:0},uSnowColor:{value:new a(T.color)},uSunDir:{value:new d},uSunColor:{value:new a},uHemiSky:{value:new a},uHemiGround:{value:new a}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:le});{let e=R.uniforms;e.tNormal.value=p.gbuf.normal,e.tDepth.value=p.gbuf.depth,e.tHeight.value=O.texture,e.tClass.value=M.texture,e.tClassBlur.value=N.texture,e.uProjInv.value=b.projectionMatrixInverse,e.uViewInv.value=b.matrixWorld,e.uShadowMat.value=C.shadow.matrix,e.uHeightRect.value=k,e.uRes={value:p.gbuf.size},e.tAO=m.tAO,e.uAOOn=m.uAOOn,e.uBands=m.uBandSoft,e.uLCDirect=m.uLCDirect,e.uLCSky=m.uLCSky,e.uLCGround=m.uLCGround}let z=new Float32Array(g*4),B=12345,xe=()=>(B=B*1664525+1013904223>>>0)/4294967296;for(let e=0;e<z.length;e++)z[e]=xe();let V=new ee;V.setAttribute(`position`,new r(new Float32Array(g*3),3)),V.setAttribute(`aSeed`,new r(z,4));let H=new f({uniforms:{uTime:{value:0},uS:{value:48},uSize:{value:.06},uSpeed:{value:1.2},uScaleProj:{value:500},uCenter:{value:new d},uWind:{value:new d},tDepth:{value:p.gbuf.depth},uRes:{value:p.gbuf.size},uNear:{value:b.near},uFar:{value:b.far},uColor:{value:new a(1,1,1)}},vertexShader:ue,fragmentShader:de,transparent:!0,depthTest:!1,depthWrite:!1}),U=new n(V,H);U.frustumCulled=!1,U.name=`wx_flakes`;let W=new l;W.add(U);let Se=new ce(W,b),G=[];function K(e){if(e)for(let e of[`tod_pool`,`tod_halo`]){let t=y.getObjectByName(e);if(t&&!G.includes(t)){y.remove(t),W.add(t),G.push(t);let e=t.material.uniforms;e?.uManual&&(e.uManual.value=1)}}else{for(let e of G){W.remove(e),y.add(e);let t=e.material.uniforms;t?.uManual&&(t.uManual.value=0)}G=[]}}let Ce=new d,q=new a,we=new te,J=48,Te=0,Y=0;p.onUpdate(e=>{if(!E)return;A||L(),Te+=e,Y+=e,Y>1&&(Y=0,K(!0));let t=R.uniforms;t.uSunDir.value.copy(C.position).sub(C.target.position).normalize(),t.uSunColor.value.copy(C.color).multiplyScalar(C.intensity),t.uHemiSky.value.copy(w.color).multiplyScalar(w.intensity),t.uHemiGround.value.copy(w.groundColor).multiplyScalar(w.intensity);let n=C.shadow.map?.depthTexture??null;t.tShadow.value=n,t.uHasShadow.value=+!!n,t.uShadowIntensity.value=C.shadow.intensity,t.uAmount.value=T.amount,t.uThresh.value=T.thresh,t.uNoiseScale.value=T.noiseScale,t.uOcclusion.value=T.occlusion&&A?1:0,t.uHeightTexel.value=fe,t.uHasMaps.value=+!!A,t.uWet.value=T.wet,t.uTrample.value=T.trample;let r=p.sky.material.uniforms?.uHor?.value;t.uHaze.value=v.time===null&&r?T.haze*Math.min(1,v.overcast/.85):0,r&&t.uHazeColor.value.copy(r),t.uFocus.value=b.position.distanceTo(p.controls.target),t.uSnowColor.value.set(T.color);let i=b.position.distanceTo(p.controls.target),a=_.find(e=>e>=i*.8)??_[_.length-1];(a>J*1.5||a<J/1.5||a!==J&&(i*.8>J||i*.8<J/2.6))&&(J=a);let s=J/48,c=H.uniforms;c.uTime.value=Te,c.uS.value=J,c.uSize.value=T.flakeSize*s,c.uSpeed.value=T.fallSpeed*s,b.getWorldDirection(Ce),c.uCenter.value.copy(b.position).addScaledVector(Ce,J*.4);let l=T.windDir*Math.PI/180;c.uWind.value.set(Math.sin(l),0,-Math.cos(l)).multiplyScalar(T.wind*s);let u=x.getDrawingBufferSize(we);c.uScaleProj.value=u.y/(2*Math.tan(b.fov*Math.PI/360)),q.copy(w.color).multiplyScalar(w.intensity*1.1).add(t.uSunColor.value.clone().multiplyScalar(.45)).multiplyScalar(.366045),c.uColor.value.setRGB(Math.min(1,q.r),Math.min(1,q.g),Math.min(1,q.b),o),V.setDrawRange(0,Math.round(Math.min(g,3e4*T.density)))});let X=p.passes.outline.material,Z=X.fragmentShader,Q=`smoothstep(0.55, 0.9, nEdge)`,Ee=`gl_FragColor = vec4(mix(base.rgb, ink, e * 0.85 * fade), base.a);`,$=Z.includes(Q)&&Z.includes(Ee)?Z.replace(Q,`${Q} * (1.0 - 0.9 * clamp((1.0 - base.a) * 2.0, 0.0, 1.0))`).replace(Ee,`gl_FragColor = vec4(mix(base.rgb, ink, e * 0.85 * fade), 1.0);`):null;return $||console.warn(`[weather] 描边着色器结构变了，雪面描边不减弱`),{get snow(){return E},params:T,setSnow(e){e!==E&&(E=e,p.gbuf.mat.side=e?2:0,p.gbuf.mat.needsUpdate=!0,$&&(X.fragmentShader=e?$:Z,X.needsUpdate=!0),e?(h(`winter`,!0),A||L(),S.insertPass(R,S.passes.indexOf(p.passes.outline)),S.insertPass(Se,S.passes.indexOf(p.passes.grade)),K(!0)):(S.removePass(R),S.removePass(Se),K(!1),h(oe(),!1)),v.setOvercast(e?T.overcast:0))},refresh(){E&&v.setOvercast(T.overcast)},debug(e){R.uniforms.uDebug.value=Number(e)}}}export{v as installWeather};