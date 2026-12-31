# 个人精读库 · 空间与视频推理

[打开个人精读库](https://02linlin.github.io/paper-shelf/)

从一道题出发，顺着原图和实验结果理解论文，再看实现细节和讲稿，最后用自测检查理解。可以搜索论文名、研究主题、正文关键词或序号（如 `#16`），按进度筛选，收藏论文并从上次读到的小节继续。图表链接打开原文或作者资料。页码按 PDF 文件计数，部分阅读器需手动翻页。

## 推荐阅读顺序

| 序号 | 论文与发表 | 阅读重点 | 直接跳转 |
|---:|---|---|---|
| 01 | [SpaceMind](https://02linlin.github.io/paper-shelf/#p1-0) · CVPR 2026 | 从表 4 区分几何分支、多头注意力和相机门控分别改变了什么。 | [实现](https://02linlin.github.io/paper-shelf/#p1-1) · [自测](https://02linlin.github.io/paper-shelf/#p1-2) |
| 02 | [GeoThinker](https://02linlin.github.io/paper-shelf/#p2-0) · ICML 2026 | 沿一个查询图块读图 3，追溯跨帧信息究竟在哪一步传进来。 | [实现](https://02linlin.github.io/paper-shelf/#p2-1) · [自测](https://02linlin.github.io/paper-shelf/#p2-2) |
| 03 | [OneCanvas](https://02linlin.github.io/paper-shelf/#p3-0) · NeurIPS 2026 | 对照图 3 和表 7，理解透视变换与统一场景表示的关系。 | [实现](https://02linlin.github.io/paper-shelf/#p3-1) · [自测](https://02linlin.github.io/paper-shelf/#p3-2) |
| 04 | [Cambrian-P](https://02linlin.github.io/paper-shelf/#p4-0) · ECCV 2026 | 用表 6 比较训练期位姿监督和推理期相机输入，分清两种成本。 | [实现](https://02linlin.github.io/paper-shelf/#p4-1) · [自测](https://02linlin.github.io/paper-shelf/#p4-2) |
| 05 | [3DThinker](https://02linlin.github.io/paper-shelf/#p5-0) · CVPR 2026 | 从图 3 的两次旋转找第一处失误，检查三维想象是否能连续使用。 | [实现](https://02linlin.github.io/paper-shelf/#p5-1) · [自测](https://02linlin.github.io/paper-shelf/#p5-2) |
| 06 | [LSR](https://02linlin.github.io/paper-shelf/#p6-0) · NeurIPS 2026 | 把表 3 和表 4 的两个 59.4 对齐，单独核算几何蒸馏带来的增量。 | [实现](https://02linlin.github.io/paper-shelf/#p6-1) · [自测](https://02linlin.github.io/paper-shelf/#p6-2) |
| 07 | [Despa](https://02linlin.github.io/paper-shelf/#p7-0) · NeurIPS 2026 | 固定数据，重算表 5 中两种位置编码的单项增益和交互。 | [实现](https://02linlin.github.io/paper-shelf/#p7-1) · [自测](https://02linlin.github.io/paper-shelf/#p7-2) |
| 08 | [OpenSpatial](https://02linlin.github.io/paper-shelf/#p8-0) · ECCV 2026 | 从同一张照片换框的例子，反查数据过滤和新增问答分别改变了什么。 | [实现](https://02linlin.github.io/paper-shelf/#p8-1) · [自测](https://02linlin.github.io/paper-shelf/#p8-2) |
| 09 | [StreamSpatial](https://02linlin.github.io/paper-shelf/#p9-0) · ECCV 2026 | 沿图 5 的重访片段，判断流式记忆应当更新旧对象，还是新增对象。 | [实现](https://02linlin.github.io/paper-shelf/#p9-1) · [自测](https://02linlin.github.io/paper-shelf/#p9-2) |
| 10 | [Cambrian-S](https://02linlin.github.io/paper-shelf/#p10-0) · ICLR 2026 | 对照表 16 与表 17，判断预测误差保留的是新奇画面还是日后需要的证据。 | [实现](https://02linlin.github.io/paper-shelf/#p10-1) · [自测](https://02linlin.github.io/paper-shelf/#p10-2) |
| 11 | [SpaceEra++](https://02linlin.github.io/paper-shelf/#p11-0) · TPAMI 2026 | 沿图 10 追踪问题变化后的选帧，回到表 IV 查同一模型下的增量。 | [实现](https://02linlin.github.io/paper-shelf/#p11-1) · [自测](https://02linlin.github.io/paper-shelf/#p11-2) |
| 12 | [Chat-Scene++](https://02linlin.github.io/paper-shelf/#p12-0) · TPAMI 2026 | 对着图 4 核对候选编号、几何重叠和语言指代成功的关系。 | [实现](https://02linlin.github.io/paper-shelf/#p12-1) · [自测](https://02linlin.github.io/paper-shelf/#p12-2) |
| 13 | [SpaRRTa](https://02linlin.github.io/paper-shelf/#p13-0) · IJCV 2026 | 把同一对象换到两个观察者的坐标系下，分开检查左右判断和数据划分。 | [实现](https://02linlin.github.io/paper-shelf/#p13-1) · [自测](https://02linlin.github.io/paper-shelf/#p13-2) |
| 14 | [UniDepthV2](https://02linlin.github.io/paper-shelf/#p14-0) · TPAMI 2026 | 用图 2 辨别光轴深度和斜距，再查表 XI 中相机信息带来的差异。 | [实现](https://02linlin.github.io/paper-shelf/#p14-1) · [自测](https://02linlin.github.io/paper-shelf/#p14-2) |
| 15 | [LLMI3D](https://02linlin.github.io/paper-shelf/#p15-0) · TMM 2026 | 固定物体和距离，只改焦距，沿表 II 对应的分支核对尺度校正。 | [实现](https://02linlin.github.io/paper-shelf/#p15-1) · [自测](https://02linlin.github.io/paper-shelf/#p15-2) |
| 16 | [VSI-Bench](https://02linlin.github.io/paper-shelf/#p16-0) · CVPR 2025 | 从真实题和评分脚本入手，分清数值容差、选择题与总分的计分方法，读懂后续论文的比较起点。 | [实现](https://02linlin.github.io/paper-shelf/#p16-1) · [自测](https://02linlin.github.io/paper-shelf/#p16-2) |
| 17 | [VGGT](https://02linlin.github.io/paper-shelf/#p17-0) · CVPR 2025 | 沿相机、深度和点图三条输出找坐标约定，比较直接回归与反投影，追清下游拿到哪层特征。 | [实现](https://02linlin.github.io/paper-shelf/#p17-1) · [自测](https://02linlin.github.io/paper-shelf/#p17-2) |
| 18 | [Spatial-MLLM](https://02linlin.github.io/paper-shelf/#p18-0) · NeurIPS 2025 | 把覆盖选帧、双编码器和训练数据三件事拆开，先找单独改变帧采样的两行结果。 | [实现](https://02linlin.github.io/paper-shelf/#p18-1) · [自测](https://02linlin.github.io/paper-shelf/#p18-2) |
| 19 | [ReVSI](https://02linlin.github.io/paper-shelf/#p19-0) · ICML 2026 | 区分题目本身可见、标注完整与模型误判。追一条标注如何穿过三维框、可见性和评测代码。 | [实现](https://02linlin.github.io/paper-shelf/#p19-1) · [自测](https://02linlin.github.io/paper-shelf/#p19-2) |
| 20 | [ConsiSpace](https://02linlin.github.io/paper-shelf/#p20-0) · ECCV 2026 | 对着相同骨干的原表，比较显式几何和隐式特征，再追相机位姿与时间戳如何约束重复计数。 | [实现](https://02linlin.github.io/paper-shelf/#p20-1) · [自测](https://02linlin.github.io/paper-shelf/#p20-2) |
| 21 | [MVRD](https://02linlin.github.io/paper-shelf/#p21-0) · NeurIPS 2026 | 从相同数据的微调、特征蒸馏和关系蒸馏三行出发，手算相似度矩阵中的一对位置。 | [实现](https://02linlin.github.io/paper-shelf/#p21-1) · [自测](https://02linlin.github.io/paper-shelf/#p21-2) |
| 22 | [GeoSR](https://02linlin.github.io/paper-shelf/#p22-0) · ECCV 2026 | 用遮挡和错配几何判断模型是否真的用到了三维分支，分清训练扰动和推理输入。 | [实现](https://02linlin.github.io/paper-shelf/#p22-1) · [自测](https://02linlin.github.io/paper-shelf/#p22-2) |
| 23 | [VLM-3R](https://02linlin.github.io/paper-shelf/#p23-0) · CVPR 2026 | 拆开额外训练数据和三维状态的贡献，查清序列重建和指令对齐发生在哪一步。 | [实现](https://02linlin.github.io/paper-shelf/#p23-1) · [自测](https://02linlin.github.io/paper-shelf/#p23-2) |
| 24 | [SpatialStack](https://02linlin.github.io/paper-shelf/#p24-0) · CVPR 2026 | 追一块局部区域穿过层间融合，对照不同注入位置对应的消融和特征相似性。 | [实现](https://02linlin.github.io/paper-shelf/#p24-1) · [自测](https://02linlin.github.io/paper-shelf/#p24-2) |
| 25 | [ViPS](https://02linlin.github.io/paper-shelf/#p25-0) · NeurIPS 2026 | 把教师监督、几何编码与测试时保留的分支逐个对上，检查不同题型有没有相反结果。 | [实现](https://02linlin.github.io/paper-shelf/#p25-1) · [自测](https://02linlin.github.io/paper-shelf/#p25-2) |
| 26 | [GeoSense](https://02linlin.github.io/paper-shelf/#p26-0) · ICML 2026 | 比较加性融合与按需插入，沿真实样例追踪何时触发几何分支，并核对增加的计算。 | [实现](https://02linlin.github.io/paper-shelf/#p26-1) · [自测](https://02linlin.github.io/paper-shelf/#p26-2) |
| 27 | [CA-MLLM](https://02linlin.github.io/paper-shelf/#p27-0) · ICLR 2026 | 在相机变化的对照里检查泛化，把图像变换、内参更新和三维定位串起来复算。 | [实现](https://02linlin.github.io/paper-shelf/#p27-1) · [自测](https://02linlin.github.io/paper-shelf/#p27-2) |
| 28 | [GS-Reasoner](https://02linlin.github.io/paper-shelf/#p28-0) · ICLR 2026 | 查明跨帧坐标对齐与绝对尺度的不同来源，复算一个物体中心到另一个物体的距离。 | [实现](https://02linlin.github.io/paper-shelf/#p28-1) · [自测](https://02linlin.github.io/paper-shelf/#p28-2) |
| 29 | [Holi-Spatial](https://02linlin.github.io/paper-shelf/#p29-0) · ICML 2026 | 沿数据生成链条追踪掩码、身份、相机位姿与最终题目，核对训练集和评测集的关系。 | [实现](https://02linlin.github.io/paper-shelf/#p29-1) · [自测](https://02linlin.github.io/paper-shelf/#p29-2) |
| 30 | [VoxAnchor](https://02linlin.github.io/paper-shelf/#p30-0) · ECCV 2026 | 追一处体素和一个语义锚点的关联，核对同一物体重复出现与不同物体被合并的区别。 | [实现](https://02linlin.github.io/paper-shelf/#p30-1) · [自测](https://02linlin.github.io/paper-shelf/#p30-2) |
| 31 | [VLM²](https://02linlin.github.io/paper-shelf/#p31-0) · ECCV 2026 | 检查三维坐标怎样参与记忆读写，沿一处重复观测定位产生漏计或多计的环节。 | [实现](https://02linlin.github.io/paper-shelf/#p31-1) · [自测](https://02linlin.github.io/paper-shelf/#p31-2) |
| 32 | [Spatial-TTT](https://02linlin.github.io/paper-shelf/#p32-0) · ECCV 2026 | 区分权重式记忆、局部注意力与保留的全局注意力，核对测试时成本与长序列失效条件。 | [实现](https://02linlin.github.io/paper-shelf/#p32-1) · [自测](https://02linlin.github.io/paper-shelf/#p32-2) |
| 33 | [Molmo2](https://02linlin.github.io/paper-shelf/#p33-0) · CVPR 2026 | 从视频计数的点和轨迹监督进入，区分找到了物体、跨帧认对身份与报对总数。 | [实现](https://02linlin.github.io/paper-shelf/#p33-1) · [自测](https://02linlin.github.io/paper-shelf/#p33-2) |
| 34 | [See & Trek](https://02linlin.github.io/paper-shelf/#p34-0) · NeurIPS 2025 | 沿颜色、时间和相机轨迹检查提示如何绑定视角，和只增加一张辅助图的做法比较。 | [实现](https://02linlin.github.io/paper-shelf/#p34-1) · [自测](https://02linlin.github.io/paper-shelf/#p34-2) |
| 35 | [EagleVision](https://02linlin.github.io/paper-shelf/#p35-0) · CVPR 2026 | 分清鸟瞰图推理、回看工具和额外训练的贡献，将一次请求对应到真正的帧区间。 | [实现](https://02linlin.github.io/paper-shelf/#p35-1) · [自测](https://02linlin.github.io/paper-shelf/#p35-2) |
| 36 | [ReRe](https://02linlin.github.io/paper-shelf/#p36-0) · ICML 2026 | 沿初始假设、三维场景与重访证据找信息增量，核对随机重试和额外计算的影响。 | [实现](https://02linlin.github.io/paper-shelf/#p36-1) · [自测](https://02linlin.github.io/paper-shelf/#p36-2) |
| 37 | [GCA](https://02linlin.github.io/paper-shelf/#p37-0) · CVPR 2026 | 挑一条工具轨迹区分坐标系解释错和几何运算错，用可定位的参数检查工具约束。 | [实现](https://02linlin.github.io/paper-shelf/#p37-1) · [自测](https://02linlin.github.io/paper-shelf/#p37-2) |
| 38 | [MindCube](https://02linlin.github.io/paper-shelf/#p38-0) · ICLR 2026 | 把关系图、同构率和问答分数分开，检查地图更准是否总意味着答得更好。 | [实现](https://02linlin.github.io/paper-shelf/#p38-1) · [自测](https://02linlin.github.io/paper-shelf/#p38-2) |
| 39 | [Allocentric Perceiver](https://02linlin.github.io/paper-shelf/#p39-0) · NeurIPS 2026 | 一个实例跨视图合并后，跟踪观察者朝向与坐标变换，寻找仍受第一视角干扰的题。 | [实现](https://02linlin.github.io/paper-shelf/#p39-1) · [自测](https://02linlin.github.io/paper-shelf/#p39-2) |
| 40 | [Why Far Looks Up](https://02linlin.github.io/paper-shelf/#p40-0) · ECCV 2026 | 用图像高低与实际远近冲突的样例，区分深度理解、读出和捷径。 | [实现](https://02linlin.github.io/paper-shelf/#p40-1) · [自测](https://02linlin.github.io/paper-shelf/#p40-2) |
| 41 | [They Can See It](https://02linlin.github.io/paper-shelf/#p41-0) · NeurIPS 2026 | 用相对位姿和选项顺序检验输出偏差，核对伪标签迭代是否改善两侧的平衡表现。 | [实现](https://02linlin.github.io/paper-shelf/#p41-1) · [自测](https://02linlin.github.io/paper-shelf/#p41-2) |
| 42 | [SpatialVLM](https://02linlin.github.io/paper-shelf/#p42-0) · CVPR 2024 | 沿单目深度、尺度和对象框追溯自动空间标注，核对生成误差怎样传给问答。 | [实现](https://02linlin.github.io/paper-shelf/#p42-1) · [自测](https://02linlin.github.io/paper-shelf/#p42-2) |
| 43 | [SpatioLM](https://02linlin.github.io/paper-shelf/#p43-0) · ICML 2026 | 追空间分支读到的视觉层和写回语言层的位置，分开核对不同物理量的结果。 | [实现](https://02linlin.github.io/paper-shelf/#p43-1) · [自测](https://02linlin.github.io/paper-shelf/#p43-2) |
| 44 | [FactoSR](https://02linlin.github.io/paper-shelf/#p44-0) · ECCV 2026 | 把路线拆成定位、匹配、验证三步，比较监督微调与强化学习各自带来的变化。 | [实现](https://02linlin.github.io/paper-shelf/#p44-1) · [自测](https://02linlin.github.io/paper-shelf/#p44-2) |
| 45 | [SenseNova-SI](https://02linlin.github.io/paper-shelf/#p45-0) · CVPR 2026 | 把数据规模、评测协议和模型专用化分开核算，留意统一模型与专用模型的差别。 | [实现](https://02linlin.github.io/paper-shelf/#p45-1) · [自测](https://02linlin.github.io/paper-shelf/#p45-2) |
| 46 | [AdaAlloc](https://02linlin.github.io/paper-shelf/#p46-0) · NeurIPS 2026 | 用总视觉预算固定的行，比较概览、检索和局部放大，核对多次调用的真实代价。 | [实现](https://02linlin.github.io/paper-shelf/#p46-1) · [自测](https://02linlin.github.io/paper-shelf/#p46-2) |
| 47 | [EgoLoc](https://02linlin.github.io/paper-shelf/#p47-0) · TPAMI 2026 | 从第一人称交互事件的定位误差出发，区分容忍帧数、命中率和定位精度。 | [实现](https://02linlin.github.io/paper-shelf/#p47-1) · [自测](https://02linlin.github.io/paper-shelf/#p47-2) |
| 48 | [3D CoCa v2](https://02linlin.github.io/paper-shelf/#p48-0) · IJCV 2026 | 固定提议框质量再看测试时搜索是否改善指代，核对描述指标与定位阈值的关系。 | [实现](https://02linlin.github.io/paper-shelf/#p48-1) · [自测](https://02linlin.github.io/paper-shelf/#p48-2) |
| 49 | [DUSt3R](https://02linlin.github.io/paper-shelf/#p49-0) · CVPR 2024 | 将成对点图、置信度与全局对齐分开，追到相对尺度和绝对尺度的边界。 | [实现](https://02linlin.github.io/paper-shelf/#p49-1) · [自测](https://02linlin.github.io/paper-shelf/#p49-2) |
| 50 | [Depth Anything 3](https://02linlin.github.io/paper-shelf/#p50-0) · ICLR 2026 | 沿深度和射线恢复位姿，区分深度精度、相机位姿与下游问答，核查与 VGGT 的实际比较条件。 | [实现](https://02linlin.github.io/paper-shelf/#p50-1) · [自测](https://02linlin.github.io/paper-shelf/#p50-2) |

## 运行与隐私

这是一个静态网站。克隆仓库后，从仓库根目录启动 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000/`。主页在 `index.html`，交互逻辑在 `app.js`，排版在 `read.css`。没有第三方分析脚本。进度与收藏仅写入当前浏览器，可通过「阅读记录」导出和导入。

## 许可与引用

[MIT 许可](LICENSE)仅适用于本站的网页程序代码（HTML 界面、CSS 及 JavaScript）。精读正文、讲稿、自测、示意图和文章内的代码示例不在该许可范围内。引用请注明来源。论文、数据集及第三方代码的权利归各自权利人，使用时请查阅相应来源的许可。
