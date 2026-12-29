// 由 暗网天堂.py 生成的骨架: 分类/站点已提取, 解析逻辑待补 (TODO)
// 踩坑清单 (2026-12-29): 见转换器 README。骨架已内置: 诊断条目/浏览器请求头/
// 禁手动 gzip 头/代理兜底占位/标题过滤词/首页填充/MP4 默认线。
const SITE = "https://dsraw.856lgvq.live";
const CATS = [
  {
    "type_id": "0",
    "type_name": "最新"
  }
];
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
// 代理兜底: 手机直连被出口 IP 挡 (403) 时走自建代理; 填 {url, token} 启用, 留空禁用
const PROXY = { url: 'https://proud-voice-bm69pn0k.sin.unikraft.app', token: '2fffb79c54250091281eb161' };
const BLOCK_RE = /萝莉|幼女|未成年|小学生|初中生|幼儿园|teen|loli|underage/i;
const blocked = (t) => BLOCK_RE.test(String(t || ''));
let lastError = '';
const diag = () => [{ vod_id: '__source_error__', vod_name: '⚠ 获取失败', vod_pic: '', vod_remarks: lastError || '无响应' }];
async function fetchText(url) {
  // 注意: 不要手动加 Accept-Encoding: gzip, 会让响应变压缩字节导致 JSON/HTML 解析失败
  const headers = { 'User-Agent': UA, Referer: SITE + '/',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' };
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
      if (r.ok) return await r.text();
      lastError = 'HTTP ' + r.status + ' @' + new URL(url).host;
    } catch (e) { lastError = String(e.message || e); }
  }
  if (PROXY) {
    try {
      const r = await fetch(PROXY.url + '/gfetch?token=' + PROXY.token + '&url=' + encodeURIComponent(url),
        { signal: AbortSignal.timeout(60000) });
      if (r.ok) return await r.text();
      lastError = '代理 HTTP ' + r.status;
    } catch (e) { lastError = '代理 ' + String(e.message || e); }
  }
  return '';
}
async function init() { return {}; }
async function home() {
  // TODO: 抓 SITE 首页解析推荐列表填 list (首页 list 为空时播放器显示无数据)
  const list = [];
  return { class: CATS, filters: {}, list: list.length ? list : diag() };
}
async function category(inReq) {
  // TODO: 按 inReq.body.id / page 拼分类 URL, 解析卡片:
  // list: [{vod_id, vod_name, vod_pic, vod_remarks}], pagecount
  // 筛选条件最多 3 行 (MiraPlay 只显示最后 3 行), 多维筛选合并行+脚本侧累积
  // 文件夹页 (vod_tag:'folder') 固定列表样式, 要海报墙用筛选 chip 两级浏览
  const list = [];
  return { list: list.length ? list : diag(), page: inReq.body.page || 1, pagecount: 1, limit: list.length, total: list.length };
}
async function detail(inReq) {
  // TODO: 详情页解析 vod_play_from / vod_play_url (集名$地址, 多集 # 分隔, 多线 $$$ 分隔)
  // 默认线放 MP4 (HLS 在部分 CDN/播放器组合下加载失败, 实测后再决定是否加 HLS 线)
  return { list: [{ vod_id: inReq.body.id, vod_name: '', vod_pic: '', vod_play_from: 'MP4', vod_play_url: '播放$' + inReq.body.id }] };
}
async function play(inReq) {
  // TODO: 直链 parse:0 (HLS 带 format:'application/x-mpegURL'); 需嗅探 parse:1
  return { parse: 0, url: String(inReq.body.id || ''), header: { 'User-Agent': UA, Referer: SITE + '/' } };
}
async function search(inReq) {
  // TODO: 站点搜索 inReq.body.wd; setcookie/clearcookie 等命令可在此拦截
  if (blocked(inReq.body.wd)) return { list: [], page: 1, pagecount: 1, limit: 0, total: 0 };
  return { list: [], page: 1, pagecount: 1, limit: 0, total: 0 };
}
export const handlers = { init, home, category, detail, play, search };
export default {
  meta: { key: "source", name: "暗网天堂", type: 3 },
  api: async (fastify) => {
    fastify.post('/init', init); fastify.post('/home', home);
    fastify.post('/category', category); fastify.post('/detail', detail);
    fastify.post('/play', play); fastify.post('/search', search);
  },
};
