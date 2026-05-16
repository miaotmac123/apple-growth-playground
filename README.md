# 光之英雄点点乐

一个给 3 岁小朋友玩的图片优先小游戏。当前版本完全离线，不需要安装依赖，直接打开 `index.html` 就能玩。

当前内置了 12 张从 Ultraman Wiki/Fandom 下载的基础奥特曼人物图，放在 `assets/ultraman/`。另外根据你补充素材里的人名扩展了一批人物图，放在 `assets/ultraman-extra/`。

游戏题库现在支持“同一个奥特曼随机多张图片”，比如赛罗、欧布、捷德、泽塔会随机出现不同照片。

## 第一版功能

- 看大图，听语音，点正确英雄图片
- 3 个大图片选项，不依赖文字阅读
- 答对有星星和徽章反馈
- 答错只温柔提示
- 图鉴模式：点图片播放角色名字

## 替换成家里的图片

把图片放到 `assets/ultraman/`，然后在 `script.js` 里的 `heroes` 数组修改：

```js
{
  id: "tiga",
  name: "迪迦",
  image: "./assets/ultraman/tiga.png",
  phrase: "谁是迪迦？",
}
```

家庭自用可以放孩子熟悉的图片。若以后要公开发布，建议继续使用原创角色和原创图片。

## 扩展素材

- `scripts/deepseek-map-ultraman.mjs`：调用 DeepSeek，把中文奥特曼名映射为 Ultra Wiki/Fandom 查询词。
- `scripts/download-extra-ultraman-assets.mjs`：按 DeepSeek 映射批量下载扩展图片。
- `deepseek-name-map.json`：本次 DeepSeek 返回和 token usage 记录。
