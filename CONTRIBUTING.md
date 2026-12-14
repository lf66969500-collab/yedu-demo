# 参与《夜渡》一渡试玩 / Contributing

## 玩一遍再提建议
解压仓库后打开 `index.html`，无需登录或联网。初始局目标是在最多四手内攒够 120 文。新手反馈尤其有用：卡在哪一步、当时理解的规则是什么、哪一个提示能帮你继续？

## 报告问题
[提交 Issue](https://github.com/lf66969500-collab/yedu-demo/issues/new)。附浏览器和版本、设备、具体操作、预期结果和实际结果。随机牌局请写清第几手、可见牌、用了什么道具、最后点了哪张牌；可附截图，但不要包含个人数据。

## 提交改动
1. 先确认问题能在公开试玩版复现，尽量把一个 PR 限定在一个问题。
2. `rules.js` 管规则，`index.html` 管界面。规则修改应附一个确定可重现的测试。
3. 在仓库目录运行 `node --test test.cjs regression.test.cjs`，再在浏览器实际打开试玩，检查翻牌、收手、结算和重开。
4. 在 PR 里说明为何修改、怎么验证。保持无运行时依赖，不提交正式版剧情、美术、音乐或第三方未授权素材。

English reports and contributions are welcome. Include a reproducible sequence, expected behavior, and actual behavior. For rule changes, add a deterministic test; for UI changes, describe what you checked in the browser.
