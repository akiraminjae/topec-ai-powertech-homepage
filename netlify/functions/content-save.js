const { contentStore } = require("./lib/store");
const { deepMerge } = require("./lib/merge");
const defaultContent = require("./lib/defaultContent");
const { getSessionFromEvent, jsonResponse } = require("./lib/auth");

const MAX_BODY_BYTES = 300 * 1024; // 300KB is generous for text content

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { ok: false, error: "Method not allowed" });
  }

  const session = getSessionFromEvent(event);
  if (!session) {
    return jsonResponse(401, { ok: false, error: "로그인이 필요합니다." });
  }

  const raw = event.body || "";
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return jsonResponse(413, { ok: false, error: "저장할 내용이 너무 큽니다." });
  }

  let incoming;
  try {
    incoming = JSON.parse(raw);
  } catch (e) {
    return jsonResponse(400, { ok: false, error: "Invalid JSON" });
  }
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) {
    return jsonResponse(400, { ok: false, error: "Invalid content shape" });
  }

  // Only allow known top-level sections to be written, so a malformed
  // payload can't pollute the store with unexpected keys.
  const allowedSections = Object.keys(defaultContent);
  const filtered = {};
  Object.keys(incoming).forEach((key) => {
    if (allowedSections.includes(key)) filtered[key] = incoming[key];
  });

  try {
    const store = contentStore();
    const existing = (await store.get("site-content", { type: "json" })) || {};
    const nextSaved = deepMerge(existing, filtered);
    await store.setJSON("site-content", nextSaved);
    const merged = deepMerge(defaultContent, nextSaved);
    return jsonResponse(200, { ok: true, content: merged });
  } catch (err) {
    return jsonResponse(500, { ok: false, error: String((err && err.message) || err) });
  }
};
