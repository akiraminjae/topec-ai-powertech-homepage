const { contentStore } = require("./lib/store");
const { deepMerge } = require("./lib/merge");
const defaultContent = require("./lib/defaultContent");
const { jsonResponse } = require("./lib/auth");

exports.handler = async function () {
  try {
    const store = contentStore();
    const saved = await store.get("site-content", { type: "json" });
    const merged = saved ? deepMerge(defaultContent, saved) : defaultContent;
    return jsonResponse(200, { ok: true, content: merged }, {
      "Cache-Control": "public, max-age=30",
    });
  } catch (err) {
    // Fall back to default content so the public site never breaks even if
    // Blobs/env config has an issue — the CMS layer is additive, not required.
    return jsonResponse(200, {
      ok: true,
      content: defaultContent,
      warning: String((err && err.message) || err),
    });
  }
};
