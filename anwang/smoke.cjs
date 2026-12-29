
    globalThis.catServerFactory = (h) => require('http').createServer(h);
    globalThis.catDartServerPort = () => 0;
    process.env.DEV_HTTP_PORT = '18931';
    const m = require("C:\\Users\\robby\\Downloads\\anwang\\index.js");
    (async () => {
      if (typeof m.start !== 'function' || typeof m.stop !== 'function') throw new Error('缺 start/stop 导出');
      await m.start({});
      await new Promise((r) => setTimeout(r, 800));
      const cfg = await (await fetch('http://127.0.0.1:18931/config')).json();
      const sites = cfg.video.sites.map((x) => x.key);
      if (!sites.includes('nodejs_source')) throw new Error('config 无线路: ' + sites.join(','));
      console.log('冒烟验证通过: /config 线路 ' + sites.join(','));
      await m.stop(); process.exit(0);
    })().catch((e) => { console.error('冒烟验证失败: ' + e.message); process.exit(1); });
  