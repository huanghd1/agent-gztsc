// Each record links an observed public example to an independent production brief.
const examples=[
 ['webgl_animation_keyframes','袖珍东京','动画','Glen Fox · Three.js','GLTFLoader / DRACOLoader / AnimationMixer','Littlest Tokyo 把一组独立运动收进同一个城市模型。拖动视角，观察前景和远处的动作是否仍然连贯。','加载压缩 GLB，读取剪辑列表，将动画绑定到场景根节点，按帧间隔更新混合器。','做原创的海港微缩模型，让吊车、灯塔和小船分别以 3、5、8 秒为周期联动。用半俯视镜头保留码头轮廓。','列出剪辑名与时长，暂停、恢复、绕背观察和重新载入均可用。'],
 ['webgl_materials_car','汽车材质实验室','产品','vicent091036 · Three.js','GLTFLoader / HDRLoader / MeshPhysicalMaterial','在车身、装饰和玻璃之间分别换色，观察清漆的窄高光与车窗透射。','加载 HDR 环境和分件模型，按对象名绑定材质，在调色面板单独修改每一组。','做一台原创城市通勤车的三色配置器。以长条柔光、浅灰地坪和低机位突出车身转角，保存选色 JSON。','车漆切换不改变玻璃，重置和重新导入配色能恢复同一外观。'],
 ['webgl_loader_gltf_iridescence','虹彩灯具','材质','Khronos · Three.js','GLTFLoader / KHR_materials_iridescence','同一盏灯从正面与侧面观察有不同色偏。光源变化和薄膜响应共同决定颜色。','从 glTF 读取虹彩材质，导入环境光并允许绕物体观察。','设计独立的薄膜灯罩，添加膜厚上下限、折射率和强度控制。拍摄中性背景下的三组角度。','附关闭虹彩时的基准图，记录材质参数，验证高光区域没有整片过曝。'],
 ['webgl_loader_gltf_transmission','橄榄与玻璃器皿','材质','Eric Chadwick · Three.js','UltraHDRLoader / KHR_materials_transmission','透明容器后方的轮廓随角度发生位移，重点看边缘厚度。','利用 GLTFLoader 读取透射材质，以环境光照明，绕中心检查边缘。','搭建磨砂香氛瓶静物，分别制作哑光陶瓷、液体与透明瓶壁。提供粗糙度和透光率控制。','交付近景和背光图，检查轮廓、瓶内遮挡和材质切换。'],
 ['webgl_postprocessing_unreal_bloom','离子引擎','特效','Mike Murdock · Prashant Sharma · Ben Houston','EffectComposer / UnrealBloomPass / OutputPass','观察暗色结构上局部光晕如何保留机械细节。','基础渲染后按亮度阈值提取泛光，再输出色调映射结果。','设计一台原创轨道信标。铜色骨架配蓝白发光核心，加入可调的阈值、半径和呼吸周期。','导出效果开关对照，暗部结构可见，禁用后处理仍能浏览。'],
 ['webgl_instancing_scatter','表面生长','实时渲染','Three.js contributors','MeshSurfaceSampler / InstancedMesh','观察同一曲面上的大量小物体如何改变大小和方向。','从模型三角面抽样位置和法线，为每个实例生成独立的变换矩阵。','制作会呼吸的珊瑚花园。用两个共享几何体放置 3000 个实例，设置固定种子和密度滑块。','记录实例数、绘制调用数和生成耗时，重置种子后构图一致。'],
 ['webgl_gpgpu_birds','群鸟避让','模拟','Three.js contributors','GPUComputationRenderer / GLSL','移动鼠标扰动鸟群，观察局部避让如何传递到整个群体。','位置和速度分别放进计算纹理，用分离、对齐、凝聚控制运动，顶点阶段读取结果。','实现原创纸片风群，增加指针扰动与风向控制；先做 16×16，再扩至 32×32。','验证移开指针后重新聚集；无浮点纹理时提供少量 CPU 粒子。'],
 ['webgl_gpgpu_water','水面扰动','模拟','Three.js contributors','GPUComputationRenderer / SimplexNoise','点击水面，观察波峰、传播和衰减。','维护高度场，写入指针扰动，用邻域高度变化恢复法线。','做一个可落雨的庭院浅池。加入石块与暖光倒影，提供静水、点击和随机雨点三种输入。','确认扰动位置和点击一致，停止输入后水面能趋于稳定。'],
 ['games_fps','第一人称碰撞场','游戏','Three.js contributors','Octree / Capsule / GLTFLoader','移动、跳跃并观察接触墙角的反馈。示例展示静态网格与胶囊体碰撞。','将场景三角形装入八叉树，移动胶囊角色并沿穿透法线修正位置。','设计原创山谷寻路游戏。控制角色找齐三座灯塔，提供路线标识、计时、触控和重新开始。','实测贴墙、坡面、跳跃、失足重生和三站通关。'],
 ['physics_rapier_vehicle_controller','越野车悬挂','游戏','Three.js · Rapier','RapierPhysics / Vehicle Controller','方向键驾驶，空格制动，R 复位。观察不同坡度的轮胎接触变化。','把车体刚体与车轮悬挂分开更新，用物理结果驱动车轮和跟随视角。','制作一辆原创四轮探测车，在三块起伏样地完成采样任务。提供转向回正、制动和翻车复位。','记录各坡段通过情况，复位后线速度与角速度归零。','@dimforge/rapier3d-compat'],
 ['css3d_periodictable','周期表的四种空间布局','3D 演示','Three.js contributors','CSS3DRenderer / Tween / TrackballControls','在表格、球面、螺旋与网格之间切换，同一个数据对象始终保留身份。','将每张 DOM 卡片包成 CSS3DObject，预计算目标位置和朝向，再对变换插值。','把 36 个自拟设计样本编排成网格、螺旋和球面。每种结构解释一个分类结论。','快速连续切换没有卡片丢失，导出五页 PPTX 和原始数据。','@tweenjs/tween.js pptxgenjs'],
 ['css3d_molecules','分子结构剧场','3D 演示','Three.js contributors','PDBLoader / CSS3DRenderer','切换结构，观察原子和键如何组成空间关系。','读取结构文件中的位置与连接，将节点、连线和标注分别绘制。','制作非生物的晶格示意课件。用自定义立方点阵表达单元、重复、视角和投影，保留中文图例。','导出五页 PPTX，核对图例、点数和线段数，注明示意数据。','pptxgenjs'],
 ['room-with-soft-shadows','柔光室内','空间','pmndrs','Drei / Soft Shadows / Caustics','观察接触阴影和离开物体后的柔化，尤其是家具与墙面交界。','官方案例索引标记焦散、后期与柔影。建议先建立单一采光口，再对比阴影软硬。','设计一间留白的陶艺工作室，以天光照亮泥坯、亚麻与木架。增加早晚光位切换。','同机位输出早晚对照，桌脚不悬空，低配模式关闭实时阴影。'],
 ['gltfjsx-400kb-drone','轻量飞行器','产品','pmndrs','gltfjsx / Bloom / Soft Shadows','观察载入体积受限时，飞行器的轮廓、灯光和阴影如何保持层次。','官方索引列出 gltfjsx、泛光和软阴影。建议保留可动部件名，再将自制模型转成组件。','制作一款折叠测绘仪，编写开合进度条和部件标注，报告优化前后模型大小。','对照优化前后外形、部件名称和动画，记录首次可交互时间。','@react-three/postprocessing postprocessing'],
 ['aquarium','透明水族箱','空间','pmndrs','Transmission / Portals','观察玻璃边界与箱内空间的遮挡关系。','官方索引列出透射和门户。建议把内部空间单独渲染，再叠加边界材质。','制作一座原创海藻微景观，控制三层景深、漂浮微粒、玻璃边缘和光线折射。','绕到背面后内外空间仍能区分，低配模式减少渲染目标尺寸。'],
 ['lusion-connectors','连接体编舞','交互','pmndrs','React Three Fiber / N8AO','观察密集物体相互接触时缝隙中的明暗变化。','官方索引标注 N8AO。建议用物理碰撞约束位移，再在屏幕空间计算遮蔽。','设计一组可拨动的彩色陶瓷积木。鼠标能推动，松开慢慢归位。','测试低帧率、归位、拖动与触屏，给出遮蔽开关对照。','@react-three/rapier @react-three/postprocessing postprocessing'],
 ['pass-through-portals','连续空间门','交互','pmndrs','React Three Fiber / Portals','移动视角时观察画框内外的透视连续性。','从官方门户示例研究嵌套场景。建议用独立相机和裁剪面控制可见范围。','做一座在白昼和极夜之间切换的展馆，提供返回入口、键盘移动与减弱动效。','验证从两面靠近和离开时没有黑屏、闪烁或相机跳变。'],
 ['ragdoll-physics','关节与重力','游戏','pmndrs','React Three Fiber / 关节系统','观察连杆之间的受力、回摆和角度限制。','从关节物理效果提炼连接点与约束关系。建议用 Rapier 的关节和独立刚体。','做一台原创港口吊机，用三段摆臂将货箱放至目标区。设置角度上限与轻微阻尼。','检测拖动、掉落、成功和重置四种状态，固定步长避免高速分离。','@react-three/rapier'],
 ['dbismut-furniture','家具选型过渡','设计','pmndrs · dbismut','Cross-fade / Transitions','在两种产品形态之间过渡，观察轮廓位置、画面亮度和交互节奏。','官方索引标注交叉淡化。建议保持相机固定，统一产品基准面与材质曝光。','做一套原创椅具选型工具，提供三种框架、布料切换、尺寸信息与清单导出。','连续切换三次无错位，导出清单与当前选项一致。'],
 ['gpgpu-curl-noise-dof','粒子流场','动态设计','pmndrs','GPGPU / Curl Noise / DOF','观察前后景不同清晰度与粒子运动方向。','参考流场与景深的组合，建议在 GPU 上积分速度，在片元阶段区分近远。','设计一张可播放的风场海报，用银灰粒子描出涡流，标题留在稳定的低密度区。','提供固定种子、暂停、静帧及低粒子版本，文字不受景深模糊。','@react-three/postprocessing postprocessing']
];
const newWorks=examples.map(([slug,name,type,author,stack,desc,process,goal,accept,extra=''],i)=>{
  const three=i<12;
  const source=three?'https://github.com/mrdoob/three.js/blob/dev/examples/'+slug+'.html':'https://github.com/pmndrs/examples/tree/main/examples/'+slug;
  const demo=three?'https://threejs.org/examples/'+slug+'.html':'https://pmndrs.github.io/examples/'+slug+'/';
  const photo=three?'https://threejs.org/examples/screenshots/'+slug+'.jpg':demo+'thumbnail.webp';
  const id='art-'+slug;
  const folder='study-'+(i+1);
  const commands=[
    'npm create vite@latest '+folder+' -- --template '+(three?'vanilla-ts':'react-ts'),
    'cd '+folder,
    'npm install three'+(three?'':' react@19 react-dom@19 @react-three/fiber@9 @react-three/drei')+(extra?' '+extra:''),
    'npm install -D @types/three',
    'npm run build',
    'npm run preview -- --host 127.0.0.1'
  ].join('\n');
  return {id,name,type,author,desc,process,goal,accept,source,demo,photo,commands,
    stack:(three?'Three.js · ':'React Three Fiber · ')+stack,
    proof:'示例源码',
    env:'Node.js 22.12+ · Vite · WebGL 2 浏览器。首次安装需要 registry.npmjs.org，查看原作需要 '+new URL(demo).host+'。本地素材放 public/assets。',
    build:'创建工程并安装依赖后，先在 '+(three?'src/main.ts':'src/App.tsx')+' 完成场景与输入，再执行 build 和 preview。产出 dist/、源码、依赖锁文件和素材出处。'
  };
});
