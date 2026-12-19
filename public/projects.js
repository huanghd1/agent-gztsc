const projects=[
 ['tidal','潮汐结','3D 作品','以三叶结为中心线，让 228 片金属薄盘沿切线排列。','Node.js 18+ / glTF 2.0 / FFmpeg','render.mjs','node render.mjs\npython movie.py',
 '在项目根目录使用 Node.js 与 Python 3.10+。FFmpeg 加入 PATH，或在虚拟环境执行 python -m pip install imageio-ffmpeg。运行时离线。','对参数曲线等步长采样，取局部正交基构造倒角盘面。按深度缓冲绘制纯 RGB 帧，编码 H.264。银蓝色主体只在三处露出橙铜标记。','检查 GLB 魔数、长度和顶点属性，5 张 1440×810 PNG 覆盖整体与微距，6 秒 MP4 为 960×540、24 fps、144 帧。','media/tidal.glb','下载三维模型',['正面','侧倾','微距','俯视','背面']],
 ['flight','落日航线','游戏作品','控制滑翔翼穿过五道光环，在山脊上方完成一次飞行。','Canvas 2D / JavaScript / Edge','exhibits.js','python -m http.server 8090 --bind 127.0.0.1',
 '现代浏览器，使用本地地址 http://127.0.0.1:8090/#flight，也可直接打开 index.html。无需外部资源。','设计暖橙到紫靛的天空、四层视差山脊和发光航标。按住鼠标、触屏或空格爬升，松开下降，固定时间步计算速度与位置，加入命中检测、结算、重开与自动飞行回放。','实测空格与触屏，验证五环积分、漏环失败、重新起飞及切换页面时停止动画。提供可直接打开的游戏与实机回放。','','开始飞行',['起飞','穿环','山谷','逆光','终点']],
 ['poster','回声印刷所','视觉设计','以数百条等距曲线排出五张可直接导出的系列海报。','Canvas 2D / PNG / JavaScript','exhibits.js','python -m http.server 8090 --bind 127.0.0.1',
 '浏览器本地运行，打开 http://127.0.0.1:8090/#poster。用系统无衬线字体和等宽字体，无需联网。','生成深蓝、柿红、青绿、荧黄、丁香紫五套配色，每张改变曲线包络、扭转角和编号。保持标题基线、印刷边距和色块对比。提供动效与定帧导出。','导出 5 张 PNG，检查文字、形状和叠色，确保换色后黑白文字对比度可读。','','导出海报',['蓝调','余烬','松石','黄昏','风信子']],
 ['slides','金属的节律','3D PPT 可视化','五页演示拆解同一件三维作品，从空间轨迹到表面反射。','Python 3 / Office Open XML / GLB','slides.py','node render.mjs\npython slides.py',
 'Python 3.10+ 标准库、Node.js 18+。本地运行，用 PowerPoint 或 LibreOffice 放映。','读取同源五个机位的 PNG。按 16:9 生成五页 PPTX，左边为可编辑标题和解说，右边展示作品。第 5 页通过 Office Model3D 嵌入 GLB，使用原始渲染作兼容预览。','验证五页、五张内嵌图、可编辑中文和模型关系。在支持 3D 的 PowerPoint 中检查最后一页能否旋转，标注未验证的版本。','media/tidal.pptx','下载 PPTX',['封面','轨迹','材质','色彩','收束']],
 ['agent','一次指令交付','Agent 工作流','将建模、调色、视频编码与交付校验串成可重跑的本地任务。','Node.js / Python / FFmpeg / SHA-256','pipeline.mjs','node pipeline.mjs\nnode pipeline.mjs --check',
 'Node.js 18+，Python 3.10+，FFmpeg 或 imageio-ffmpeg。可离线制作，公共来源连接情况另记在清单。','从空输出目录开始，按顺序生成资产，记录每个进程退出码与耗时。验证 GLB、PNG、MP4 和文件散列，全部成功后才更新清单。','检查 12 项资产的路径、字节数及 SHA-256，复跑 --check 核验，提交 JSON、源代码和可传递的 ZIP。','manifest.json','下载交付清单',['建模','插件','视频','清单','校验']],
 ['network','环境与连通性','技术环境','查看本次构建环境及五个公开依赖来源的实测响应。','Node.js / HTTPS / Fetch','pipeline.mjs','node --version\nnode pipeline.mjs --check',
 '在附带 media 目录的项目根目录执行。Node.js 18+，正常 DNS、HTTPS 出站与系统信任链。只使用公开站点，无需令牌。','读取本机架构、内存与运行时版本。逐个对 GitHub API、GitHub、原始资源、npm 与 PyPI 的公开首页发 HEAD 请求，单项超时 4500ms。记录实际结果与时间。','逐项标明 HTTP 状态或错误代码。断网仍能读取已有清单，区分连接成功、跳转和请求失败。','manifest.json','下载实测记录',['GitHub API','GitHub','原始资源','npm','PyPI']],
 ['finish','光谱调色器','插件开发','将同一个 RGB8 渲染接口接入五条独立的颜色映射曲线。','Node.js / ESM / RGB8','finish.mjs','node render.mjs --plugin',
 'Node.js 18+。将 finish.mjs 与 render.mjs 放入同一目录，由 --plugin 参数加载。运行时不需要网络。','实现 finish(rgb,preset)，按加权亮度映射四个颜色控制点并线性插值。插件仅处理输入的 RGB8 缓冲区，独立文件名输出，保留原始渲染。','逐个测试 0 到 4 号预设和非法输入，导出 5 张 960×540 PNG，核对原始渲染校验值。','finish.mjs','下载插件',['冷萃','熔岩','松绿','琥珀','极紫']],
 ['format','GLB 结构透视','格式逆向','逐段读取自制三维模型，定位顶点、法线、颜色和索引的字节区间。','Node.js / Buffer / glTF','inspect.mjs','node inspect.mjs media/tidal.glb',
 'Node.js 18+，本地自有 GLB 2.0 样本，无需网络。','用小端序读取文件头与块长度，解析 JSON 及 BIN，映射 accessor 到 bufferView 并计算实际字节范围。对照自制模型检查边界，输出人类可读的字段表。','用正确文件和截断样本各测试一次，核实顶点数量与索引范围。交付解析代码及 JSON。','media/structure.json','下载结构报告',['文件头','顶点','法线','颜色','索引']],
 ['assets','资产校验台','软件工程','把本地文件与构建清单逐字节核对，发现传输中的缺失或改动。','Browser File API / Web Crypto / SHA-256','exhibits.js','node pipeline.mjs --check\npython -m http.server 8090 --bind 127.0.0.1',
 '打开 http://127.0.0.1:8090/#assets。浏览器读取本地文件，不上传文件内容。','使用构建生成的 manifest.json，按文件名定位记录，读取所选文件，使用 crypto.subtle.digest 计算 SHA-256，明确展示通过、未知或不匹配。','测试原始 GLB、同名修改副本及未登记文件。报告文件大小、真实散列和核对结果。','','校验文件',['模型','视频','原图','细节','调色']]
].map(([id,name,type,desc,stack,source,commands,env,steps,accept,download,action,shots])=>({id,name,type,desc,stack,source,commands,env,steps,accept,download,action,shots}));
const slideCopy=[
 ['金属的节律','一条闭合曲线，228 片金属薄盘。'],
 ['沿曲线排列','每个截面都垂直于中心线的切向。'],
 ['光落在倒角上','七层截面连接出连续的边缘高光。'],
 ['三段铜色','每隔 76 片，用橙铜色标记一次转折。'],
 ['回到起点','三个环扣合为一条连续的空间轨迹。']
];
const specs={
 tidal:'实现 render.mjs 和 movie.py。令 t 在 [0,2π) 等分 228 份，r=1.48+0.56cos(3t)，中心为 (r cos(2t),r sin(2t),0.84sin(3t))。每盘 7 层截面，每层 40 点，半径 0.535+0.05sin(6t)，厚度 0.064，法线单位化。三处各五片铜色，余下银蓝。输出 media/tidal.glb 与 tidal-0.png 到 tidal-4.png。movie.py 用子进程将 node render.mjs --movie 的 rgb24 原始帧交 FFmpeg 编码为 media/tidal.mp4。',
 flight:'创建 index.html、exhibits.js。画布 1200×675，滑翔翼 x=285，初始 y=240，按下加速度 -645，松开 +490，限速 265 px/s，步长 1/120s。每 1.8 秒经过一环，中心高度依次 320、175、375、225、275，中心误差小于 73 像素命中。结束可重开。',
 poster:'交付 index.html 和 exhibits.js。画布 1200×675，左上超大 ECHO 字标，右侧 145 条旋转椭圆，圆心沿半径 158+61sin(3a+t+i)+26cos(5a-2t) 的曲线移动，a 覆盖一圈。五色背景依次 #1c32d4、#fa532e、#023b32、#e7ff35、#beb5ff。两倍尺寸导出。',
 slides:'编写 render.mjs 与 slides.py。生成由 228 枚银色薄盘按三叶结曲线相扣、带三道橙铜点缀的雕塑，输出 GLB 与五个机位 PNG。演示页左侧 41% 深炭色文字区，右侧为同源图像，标题依次为金属的节律、沿曲线排列、光落在倒角上、三段铜色、回到起点。输出 media/tidal.pptx。',
 agent:'编写 pipeline.mjs 按顺序调用 node render.mjs、node render.mjs --plugin、python movie.py。生成银蓝与铜色金属三叶结 GLB、五个 PNG 机位、五个调色 PNG 和 6 秒 MP4，再以原子替换写入 manifest.json。--check 跳过制作并校验已有产物。',
 network:'实现 pipeline.mjs --check，按顺序检查 api.github.com、github.com、raw.githubusercontent.com、registry.npmjs.org、pypi.org，使用系统默认证书。写入 manifest.json 的 environment、network、time 字段，并做本地 HTML 状态视图。无随包资产时跳过资产核验。',
 finish:'编写 render.mjs 与 finish.mjs。宿主以 ESM 动态导入 finish，传入三维金属曲面渲染的 RGB8 Buffer。用 0.23R+0.66G+0.11B 计算亮度，五种预设分别为青、红、绿、金、紫。输出 media/finish-0.png 至 finish-4.png。',
 format:'样本为 GLB 2.0 单 BIN、紧密排列的 VEC3 Float32 属性与 SCALAR Uint32 索引。没有随包样本时，先生成自有样本 media/tidal.glb。核对 glTF 文件头、JSON 与 BIN 标识、长度、小端偏移和索引上界。输出 media/structure.json。',
 assets:'编写 index.html、exhibits.js 与 pipeline.mjs。--check 按目录扫描自有 media 样本（如无则先生成一组测试数据），以 name、bytes、hash 生成可在网页中读取的 manifest.json 清单。只在本地验证文件，提供键盘可操作的选择框和结果文本。'
};
