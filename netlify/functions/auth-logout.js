const { makeClearCookie, jsonResponse } = require("./lib/auth");

exports.handler = async function () {
  return jsonResponse(200, { ok: true }, { "Set-Cookie": makeClearCookie() });
};
