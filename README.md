# CatPawOpen 源 (MiraPlay)

供 MiraPlay 等支持 CatPawOpen 协议的播放器导入的自定义源。

## 导入

整合版（多站点 + shenmiyuan），MiraPlay 首页添加 CatPawOpen 源，裸填（不要包 JSON 外壳）：

```
https://raw.githubusercontent.com/DawningHanks/catpawopen/main/index.js.md5
```

纯 shenmiyuan 版：

```
https://raw.githubusercontent.com/DawningHanks/catpawopen/main/shenmiyuan/index.js.md5
```

剧迷 + 17c + 官方聚合 独立版：

```
https://raw.githubusercontent.com/DawningHanks/catpawopen/main/gimy/index.js.md5
```

## 文件

- `index.js` — 整合版运行时
- `shenmiyuan/index.js` — 纯版运行时
- `index.js.md5` / `index.config.js.md5` — MD5 旁车，播放器先拉旁车校验再拉源文件
- `index.config.js` — 最小配置，无账号信息

同目录文件不要改名。

## 说明

- shenmiyuan 分类：最近更新 / 新作上市 / 今日热门 / 本周热门 / 本月热门 / 中文字幕 / 无码流出 / 女优排行；支持搜索。
- 播放默认流畅档，可切换清晰度。
- 仅供个人在合法、成年且当地允许的范围内使用。

无代理环境可用自有反代地址（与上面一一对应）：

```
https://gh.tamato.cc.cd/index.js.md5
https://gh.tamato.cc.cd/shenmiyuan/index.js.md5
https://gh.tamato.cc.cd/gimy/index.js.md5
```
