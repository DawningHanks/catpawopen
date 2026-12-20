# CatPawOpen MissAV 源 (MiraPlay)

只含 MissAV 一个站点的 CatPawOpen 独立包, 供 MiraPlay 等支持 CatPawOpen 协议的播放器导入。

## 导入

MiraPlay 首页右上角添加 → CatPawOpen 源 → 裸填 (不要包 JSON 外壳):

```
https://raw.githubusercontent.com/DawningHanks/catpawopen-missav/main/index.config.js.md5
```

添加成功后进入该源, 站点列表选 MissAV。

## 文件

- `index.js` — CatPawOpen 运行时, MissAV 站源已打包在内
- `index.js.md5` / `index.config.js.md5` — MD5 旁车, 播放器先拉旁车校验再拉源文件
- `index.config.js` — 最小配置, 无账号信息

4 个文件必须同目录、不要改名。

## 说明

- 分类: 最新 / 发行日期 / 今日热门 / 本周热门 / 本月热门 / 中文字幕 / 无码流出; 支持搜索。
- 播放地址在点击播放时现抓详情页提取 m3u8, 带 Referer/User-Agent 请求头。
- missav.ws 有 Cloudflare 验证: 脚本用播放器所在设备的网络抓取,
  该网络被验证拦截时接口明确报 403, 不做验证绕过。
- 仅供个人在合法、成年且当地允许的范围内使用。
