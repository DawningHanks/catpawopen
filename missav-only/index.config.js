var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../../../process_files/qita/catpawopen-missav/index.config.src.js
var index_config_src_exports = {};
__export(index_config_src_exports, {
  default: () => index_config_src_default
});
module.exports = __toCommonJS(index_config_src_exports);
var index_config_src_default = {
  ali: { token: "", prefix: "阿里" },
  quark: { cookie: "" },
  uc: { cookie: "", token: "", ut: "" },
  y115: { cookie: "" },
  baidu: { cookie: "" },
  sites: { list: [] },
  pans: { list: [] },
  danmu: { urls: [], autoPush: true, debug: false },
  t4: { list: [] },
  cms: { list: [] },
  color: [],
  live2vod: { sources: [], showMode: "groups", def_pic: "" },
  alist: []
};
