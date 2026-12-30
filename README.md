# 个人精读库 · 空间与视频推理

[打开个人精读库](https://02linlin.github.io/paper-shelf/)

从一道题出发，依次阅读论文思路、实现细节和讲稿，最后用自测检查理解。可以通过论文名、研究主题或正文关键词检索，按进度筛选，收藏论文并从上次读到的小节继续。支持调整字号和切换深浅配色。图表旁的链接打开原文或作者资料。页码按 PDF 文件计数，部分阅读器需手动翻页。

## 阅读目录

- [SpaceMind · CVPR 2026](https://02linlin.github.io/paper-shelf/#p1-0)　冰箱和椅子出现在不同画面，模型怎么估计距离？
- [GeoThinker · ICML 2026](https://02linlin.github.io/paper-shelf/#p2-0)　每个图块只查同一帧，为什么还能获得别的帧里的信息？
- [OneCanvas · NeurIPS 2026](https://02linlin.github.io/paper-shelf/#p3-0)　照片里电视就在正前方，为什么看电视的人还得右转？
- [Cambrian-P · ECCV 2026](https://02linlin.github.io/paper-shelf/#p4-0)　训练时学过相机运动，答题时还需要保留相机 token 吗？
- [3DThinker · CVPR 2026](https://02linlin.github.io/paper-shelf/#p5-0)　答对了蓝球方位，为什么连转两次就答错了？
- [LSR · NeurIPS 2026](https://02linlin.github.io/paper-shelf/#p6-0)　站在电视旁看床，交换两个物体以后，还能判断桌子在左还是右吗？
- [Despa · NeurIPS 2026](https://02linlin.github.io/paper-shelf/#p7-0)　已知百叶帘的高度，能算出整扇窗有多高吗？深度究竟写进了哪里？
- [OpenSpatial · ECCV 2026](https://02linlin.github.io/paper-shelf/#p8-0)　同一张屋内照片，换个框色，为什么得重新计算谁离谁更远？
- [StreamSpatial · ECCV 2026](https://02linlin.github.io/paper-shelf/#p9-0)　镜头绕回书桌，眼前两把椅子，为什么累计见过三把？
- [Cambrian-S · ICLR 2026](https://02linlin.github.io/paper-shelf/#p10-0)　问题还没来，模型如何用下一帧的预测误差决定该记哪些细节？
- [SpaceEra++ · TPAMI 2026](https://02linlin.github.io/paper-shelf/#p11-0)　站在床边，把灯和垃圾桶在问句里调换位置，选出的帧也要换吗？
- [Chat-Scene++ · TPAMI 2026](https://02linlin.github.io/paper-shelf/#p12-0)　同一把蓝灰色椅子，标注写 020，答 029 能拿分吗？
- [SpaRRTa · IJCV 2026](https://02linlin.github.io/paper-shelf/#p13-0)　照片里骆驼在左，站到画中人的位置看，还在左边吗？
- [UniDepthV2 · TPAMI 2026](https://02linlin.github.io/paper-shelf/#p14-0)　两个靠枕，沿光轴更近的那个，用卷尺量也更近吗？
- [LLMI3D · TMM 2026](https://02linlin.github.io/paper-shelf/#p15-0)　车停在 20 米处，镜头焦距翻倍，哪个深度值应该减半？

## 运行与隐私

这是一个静态网站。克隆仓库后，从仓库根目录启动 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000/`。主页在 `index.html`，交互逻辑在 `app.js`，排版在 `read.css`。没有第三方分析脚本。进度与收藏仅写入当前浏览器，可通过「阅读记录」导出和导入。

## 许可与引用

[MIT 许可](LICENSE)仅适用于本站的网页程序代码（HTML 界面、CSS 及 JavaScript）。精读正文、讲稿、自测、示意图和文章内的代码示例不在该许可范围内。引用请注明来源。论文、数据集及第三方代码的权利归各自权利人，使用时请查阅相应来源的许可。
