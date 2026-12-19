// Public reference index. The implementation brief for each original study is editorial.
const r3fGuide='https://r3f.docs.pmnd.rs/getting-started/examples';
const galleryHome='https://pmndrs.github.io/examples/';
const studies=[
  ['light','光与材质','三维渲染','让折射、焦散和体积光成为构图的一部分。',[
    ['glass-flower','玻璃花','透射 · 辉光','让透光体的边缘映出柔光箱，控制高亮溢出。','设计一枚由 12 片曲面构成的玻璃风标。用 MeshTransmissionMaterial 处理透射，Bloom 只影响最亮部分，加入冷色侧光和缓慢转动的暖光。','切换低画质后轮廓与背景仍可辨，五个机位不得出现纯白剪切。'],
    ['caustics','焦散实验','光线聚焦 · 软阴影','光通过透明物聚集到承接面，观察光斑如何随物体移动。','用 drei Caustics 包裹不对称玻璃体，接收面采用哑光石膏，固定镜头，移动光源测试。控制计算帧数并提供静态降级。','交付三个不同灯位的对照图，标注焦散落点。'],
    ['diamond-ring','宝石切面','折射 · 环境反射','复杂切面需要清晰的反射条和稳定的轮廓。','做原创矿石陈列装置。用低多边形切面和环境贴图区分材质，在独立色调映射下对照粗糙度。','近景检查背面、断面高光和轮廓锯齿。'],
    ['monitors','屏幕阵列','景深 · 泛光 · 反射','屏幕自发光和周围暗部反射一起决定空间感。','做复古音频实验室。用 CanvasTexture 驱动示波器波形，使用反射地面和浅景深，预设静音。','切换屏幕内容时不累积纹理，文字在焦平面可读。'],
    ['volumetric-light-godray','穿透光束','体积光 · 遮挡','利用遮挡和反射建立画面远近。','做天窗下的展厅。先烘焙明暗关系，再以低分辨率散射缓冲叠加光柱，使用深度遮挡。','从侧面与正面验证光束只从窗洞穿入。']
  ]],
  ['playground','游戏与物理','游戏研究','用原作观察操控、碰撞和镜头响应，再做独立玩法。',[
    ['racing-game','赛车运动','追踪相机 · 输入','观察相机与车辆之间的弹性跟随。','做原创海上浮标竞速。固定物理步长，使用方向输入、阻尼追逐相机、三段计时和错过浮标后的回退点。','键盘、触屏均能完成一局，暂停恢复无速度跳变。'],
    ['pinball-in-70-lines','弹性碰撞','反弹 · 刚体','观察接触瞬间的方向变化和反馈。','做一款原创声波导引游戏。玩家控制两个旋转反射面，把光球送入不同音阶区域，加入连续碰撞检测。','验证高速运动不穿透，同一触发区不会在单帧重复计分。'],
    ['space-game','空间穿行','深度 · 速度感','比较近景遮挡和远景星点对相对速度的表现。','创造星尘采样飞行，划分前中后景，以对象池管理粒子和采样点，保留速度上限。','持续运行一局，检查内存、计分、失败与重开。'],
    ['ecctrl-fisheye','角色漫游','角色控制 · 鱼眼镜头','观察地面接触、视角变化和输入方向。','搭一座漂浮植物园，使用胶囊碰撞体和可调镜头，加入爬坡、落地、回到入口。','测试坡顶、平台边缘、相机遮挡和触控操作。'],
    ['basic-ballpit','球池互动','刚体 · 实例化','观察大量小球彼此推动时的密度与节奏。','用实例化球体做一张可拨动的声学桌面，以运动学指针和动态刚体产生接触，限制同时活动的数量。','给出 32 和 128 个对象的性能记录与降级开关。']
  ]],
  ['design','交互与产品','设计作品','从选材到画廊，把用户操作落实到模型和镜头。',[
    ['shoe-configurator','材质配置器','分区材质 · 选色','观察模型部件与颜色面板如何联动。','为原创便携音箱建立布面、旋钮、框架三类命名材质，射线拾取和键盘按钮共用一份状态，导出配色 JSON。','选取一种材质只影响指定分区，支持重置和再次导入。'],
    ['t-shirt-configurator','图案定制','贴花 · 柔影','观察图案如何附着到曲面并跟随转动。','制作可定制帆布包，用本地图片生成贴花，规范宽高比和印刷区域，预览正反面。','导出海报与选项清单，图片离线加载。'],
    ['floating-laptop','悬浮设备','产品镜头 · 开合','观察铰链动作、设备漂浮和屏幕视差。','建模一台原创折叠阅读器，在真实铰链位置设置旋转中心，使开合进度驱动屏幕亮度。','拖动和键盘可控制开合，闭合无穿模。'],
    ['image-gallery','空间画廊','反射 · 作品标注','观察空间移动与作品详情之间的切换。','搭建原创摄影展，沿弧线排布自有照片，选中后对齐相机，提供退出和无动效浏览。','测试返回原位置、深链接及移动端单列模式。'],
    ['horizontal-tiles','横向影集','滚动 · 构图','用横向移动组织一组不同裁幅的作品。','做一组建筑摄影横向画册。只预载当前与相邻图片，使用阻尼滚动、键盘跳转和标题联动。','检查首尾边界、快速滚动和减少动态效果设置。']
  ]],
  ['story','三维叙事','演示可视化','从真实交互镜头中提炼演示节奏，转成可播放的 PPT。',[
    ['enter-portals','穿越画框','场景门户 · 镜头转场','观察视线如何从一个画框进入另一处空间。','为原创海洋科考站制作五站巡游。用场景门户和独立渲染目标建立嵌套视图，相机沿 CatmullRomCurve3 等弧长前进，设置独立注视点并在每站停留。','到达五站均有稳定构图，检查相机翻转和匀速性。'],
    ['gltf-animations-tied-to-scroll','滚动拆解','GLTF 动画 · 滚动','将用户的滚动距离转成模型的动作进度。','以自制折叠家具为题，滚动进度映射 AnimationMixer.setTime，按时间点解释开合、锁定和收纳。','反向滚动可返回原状态，导出五个关键帧。'],
    ['scrollcontrols-with-minimap','演示地图','导航 · 滚动进度','缩略地图帮助定位长叙事中的当前章节。','做五段式城市演变地图。章节、缩略地图与相机共享归一化进度，支持章节直达。','逐页核验焦点位置、地图高亮和截图一致。'],
    ['audio-analyser','声音可视化','频谱 · 时间序列','把声音的能量分布映射成图形。','以本地生成的短音频做三维频谱。用 AnalyserNode 计算频带能量，绘制实例柱体和时间刻度。','点击后才播放，静音与暂停可用，标明频率单位。'],
    ['camera-scroll','景深分镜','相机 · 滚动','用镜头距离与构图突出当前讲述对象。','设计一组分子结构科普镜头。用五个相机位置从整体切换到局部，锁定文本安全区。','16:9 中字幕无重叠，五个镜头可独立导航。']
  ]]
];
const linksForStudy=[
 ['官方案例索引',r3fGuide],
 ['安装文档','https://r3f.docs.pmnd.rs/getting-started/installation'],
 ['演示转换','https://manim-slides.eertmans.be/latest/reference/sharing.html']
];
for(const [id,name,type,desc,cases] of studies){
  const extra=id==='playground'?' @react-three/rapier':id==='light'?' @react-three/postprocessing postprocessing':id==='story'?' pptxgenjs':'';
  projects.push({id,name,type,desc,cases,shots:cases.map(c=>c[1]),stack:'React 19 · React Three Fiber 9 · Three.js · Drei'+(id==='story'?' · PptxGenJS':''),
    env:'Node 22.12+，WebGL 2。首次安装连接 npm 官方源。原作入口访问 pmndrs.github.io，原创项目的媒体随工程保存。',
    commands:['npm create vite@latest study-'+id+' -- --template react-ts','cd study-'+id,'npm install react@19 react-dom@19 three @react-three/fiber@9 @react-three/drei'+extra,'npm install -D @types/three','npm run dev -- --host 127.0.0.1'].join('\n'),
    action:'打开互动原作',source:'collection.js',steps:cases[0][4],accept:cases[0][5]});
}
const methods={
 agent:['Spec Kit · 从需求到代码','GitHub','https://github.github.com/spec-kit/integrations/codex.html',
 '在新目录用 Git、uv 和 Codex CLI 建立规范驱动的工程。先定义成品、关键用户动作与验收标准，再拆成可独立检查的任务。','uv tool install specify-cli\nspecify init studio-pipeline --integration codex\ncd studio-pipeline',
 '在初始化后的 Codex 会话依次使用 $speckit-specify、$speckit-plan、$speckit-tasks、$speckit-implement。给每个任务绑定输入、输出、失败重试条件及验收。保留规格、任务清单、运行日志和最终交付目录。','https://github.com/github/spec-kit'],
 assets:['测试 Agent · 自动验收','Microsoft Playwright','https://playwright.dev/docs/test-agents',
 '在接收方的项目内配置 Playwright Test，使用测试规划、生成和修复三个角色检查本地作品。','npm install -D @playwright/test\nnpx playwright install chromium\nnpx playwright init-agents --loop=codex\nnpx playwright test --workers=1 --trace retain-on-failure',
 '初始化后先写 playwright.config.ts，使用本地 webServer 和 Chromium。让 planner 写 specs/asset-check.md，generator 实现正确文件、同名损坏文件和未登记文件三条路径，healer 复核失败轨迹。禁止移除断言来掩盖错误。最后执行测试并归档 HTML 报告。','https://playwright.dev/docs/trace-viewer'],
 network:['浏览器联调 · Playwright MCP','Microsoft','https://github.com/microsoft/playwright-mcp',
 '在支持 MCP 的客户端里添加名为 playwright 的本地 stdio 服务，使用隔离浏览器验证自己的本地站点。','npx -y @playwright/mcp@latest --isolated --headless',
 '将 npx 设为 command，后续各参数逐项写入 args。Windows 可用 npx.cmd。由客户端按需启动；初次安装需要 registry.npmjs.org 及 Playwright 浏览器下载源。只打开本地站，核对缓存、离线状态和刷新结果，保存页面截图与错误信息。完成后关闭会话。','https://playwright.dev/docs/test-agents'],
 format:['GLB 双重校验','glTF Transform','https://gltf-transform.dev/cli',
 '用独立工具核对自有模型解析结果，保留原始输入；生成的优化副本独立命名。','npm install -D @gltf-transform/cli\nnpx gltf-transform inspect media/tidal.glb\nnpx gltf-transform optimize media/tidal.glb media/optimized.glb --compress draco\nnpx gltf-transform inspect media/optimized.glb',
 '比对原始、压缩后文件的顶点、三角面、材质、边界与字节数。查看器加载 Draco 解码器后对照同机位截图。自带解析器只处理本项目未压缩样本。','https://github.com/KhronosGroup/glTF-Validator'],
 finish:['渲染扩展 · 离线出片','Remotion','https://github.com/remotion-dev/template-three',
 '在单独项目中接入 React Three Fiber 的逐帧渲染，使用公开模板的版本组合，首次安装连接 GitHub 和 npm。','git clone --depth 1 https://github.com/remotion-dev/template-three.git motion-study\ncd motion-study\nnpm install\nnpx remotion compositions\nnpx remotion render --concurrency=1',
 '用自己的 GLB、相机和色彩替换模板演示内容。以帧号计算角度并固定随机种子，导出 144 帧。先核对模板和依赖许可。选取首尾帧、微距与材质过渡图，验证无跳帧。','https://www.remotion.dev/docs/three-canvas'],
 slides:['3D 动画转 PowerPoint','Manim Slides','https://github.com/jeertmans/manim-slides/blob/main/example.py',
 '创建 Python 虚拟环境并激活，确认可用 FFmpeg、Manim 所需系统库和中文字体。PowerPoint 转换为实验功能。','python -m pip install manim "manim-slides[pptx]"\nmanim-slides render scene.py OrbitStudy\nmanim-slides convert --to=pptx OrbitStudy orbit-study.pptx',
 '先编写 scene.py。用 ThreeDSlide 实现 OrbitStudy，创建三维曲面与五次视角变化，以 next_slide 分段，文字固定在屏幕坐标系。先出短片，核对转场、中文与封面。目标机器检查嵌入视频，另交 PDF 静态备份。','https://github.com/jeertmans/manim-slides/blob/main/docs/source/reference/sharing.md'],
 flight:['物理与场景分层','Godot Foundation','https://github.com/godotengine/godot-demo-projects',
 '选择与目标 Godot 4 版本对应的示例分支，研究场景树、输入和固定物理步。用原创图形建立全新项目。','godot --version\ngodot --headless --path . --import\ngodot --path .',
 '用 GDScript 的 _physics_process 实现飞行，Area2D 记录穿环，Camera2D 管理视差；用 InputMap 映射键盘和触控。保存 project.godot 和主场景，验收暂停、重开和得分。','https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html'],
 tidal:['空间交互 · 世界与输入解耦','Bruno Simon','https://github.com/brunosimon/folio-2025',
 '参考作者公开的 Three.js、Rapier 和 Howler.js 技术组合，设计自己的展厅交互，不复用原作场景。','npm create vite@latest sculpture-room -- --template vanilla-ts\ncd sculpture-room\nnpm install three @dimforge/rapier3d-compat howler\nnpm install -D @types/three @types/howler',
 '读入自有 GLB，将物理碰撞与展示网格分离，为键盘和触控统一输入，交互后才解锁音频。npm run build 后用 npm run preview -- --host 127.0.0.1 检查入口和性能。','https://bruno-simon.com/'],
 poster:['组件化交付 · 设计到工程','Penpot','https://github.com/penpot/penpot',
 '使用 Penpot 中的布局、组件和色彩变量固化五套海报，交付可改尺寸的设计源文件。','python -m http.server 8090 --bind 127.0.0.1',
 '在有权限的 Penpot 工作区建立字阶、颜色、边距和编号组件，将五张海报生成 16:9 与 4:5 画板。浏览器和画板并排检查字重与基线。无法连接设计工作区时保留本地 SVG 和变量清单并标注状态。','https://help.penpot.app/']
};
