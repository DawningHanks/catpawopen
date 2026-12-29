
import fastify from 'fastify';
import { JsonDB, Config } from 'node-json-db';
import axios from 'axios';
import spider from './spider.js';
const spiders = [spider];
let server = null;
export async function start(config) {
  server = fastify({ serverFactory: catServerFactory, forceCloseConnections: true, maxParamLength: 10240 });
  server.messageToDart = async (data, inReq) => {
    try {
      if (!data.prefix) data.prefix = inReq ? inReq.server.prefix : '';
      const port = catDartServerPort();
      if (port == 0) return null;
      const resp = await axios.post('http://127.0.0.1:' + port + '/msg', data);
      return resp.data;
    } catch (e) { return null; }
  };
  server.address = function () {
    const r = this.server.address();
    r.url = 'http://' + r.address + ':' + r.port;
    r.dynamic = 'js2p://_WEB_';
    return r;
  };
  server.stop = false;
  server.config = config || {};
  server.db = new JsonDB(new Config((process.env['NODE_PATH'] || '.') + '/db.json', true, true, '/', true));
  server.register(async (f) => {
    for (const s of spiders) f.register(s.api, { prefix: '/spider/' + s.meta.key + '/' + s.meta.type });
    f.get('/check', async () => ({ run: !f.stop }));
    f.get('/config', async () => ({
      video: { sites: spiders.map((s) => ({ ...s.meta, key: 'nodejs_' + s.meta.key, api: '/spider/' + s.meta.key + '/' + s.meta.type })) },
      read: { sites: [] }, comic: { sites: [] }, music: { sites: [] }, pan: { sites: [] }, color: [],
    }));
  });
  server.listen({ port: process.env['DEV_HTTP_PORT'] || 0, host: '127.0.0.1' });
}
export async function stop() { if (server) server.close(); server = null; }
