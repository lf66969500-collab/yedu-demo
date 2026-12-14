# 夜渡 · 一渡试玩 / Night Ferry

一个独立的中文卡牌小游戏。翻牌、叠倍率、决定何时收手：四手内攒够 120 文就能渡河。试玩只保留一段挑战，使用文字和简单图形，不含正式版素材。

A standalone, browser-based card game demo with a small, dependency-free rules engine. Core rules are separate from the UI so they can be tested and reused.

## 开始游戏 / Play

- [在线试玩](https://lf66969500-collab.github.io/yedu-demo/)
- 离线：下载仓库并解压，浏览器打开 `index.html`，无需安装依赖。

## 小工具 / Tools

- [渡资算盘 / Score & Risk Calculator](https://lf66969500-collab.github.io/yedu-demo/calculator.html)：输入翻开的牌和已收渡资，计算当前分数、下一翻撞鬼概率、再翻一张的可能得分。离线可打开 `calculator.html`，与 `rules.js` 放在同一目录。

## 测试与贡献 / Tests and contributions

安装 Node.js 后运行 `node --test test.cjs regression.test.cjs`。测试包括 500 个固定种子，以及照妖镜、重复结算和末手胜负等边界。

[报告问题](https://github.com/lf66969500-collab/yedu-demo/issues/new) · [贡献指南](CONTRIBUTING.md) · [更新记录](CHANGELOG.md)

## 许可 / License

本仓库的试玩代码采用 [MIT 许可](LICENSE)。许可不涵盖未公开的完整版、剧情、美术、音乐或商标权。

