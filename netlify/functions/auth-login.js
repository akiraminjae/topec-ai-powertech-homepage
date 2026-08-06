const crypto = require("crypto");
const { makeSessionCookie, jsonResponse } = require("./lib/auth");

function timingSafeEqualStr(a, b) {
  const aBuf = Buffer.from(String(a));
  const bBuf = Buffer.from(String(b));
  if (aBuf.length !== bBuf.length) {
    // still run a comparison of equal-length buffers to avoid short-circuit timing leak
    crypto.timingSafeEqual(aBuf, aBuf);
    return false;
  }
  return crypto.timingSafeEqual(aBuf, bBuf);
}

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { ok: false, error: "Method not allowed" });
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch (e) {
    return jsonResponse(400, { ok: false, error: "Invalid JSON" });
  }

  const { username, password } = body;
  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;

  if (!expectedUser || !expectedPass) {
    return jsonResponse(500, { ok: false, error: "관리자 계정이 서버에 설정되어 있지 않습니다." });
  }

  const userOk = typeof username === "string" && timingSafeEqualStr(username, expectedUser);
  const passOk = typeof password === "string" && timingSafeEqualStr(password, expectedPass);

  if (!userOk || !passOk) {
    return jsonResponse(401, { ok: false, error: "아이디 또는 비밀번호가 올바르지 않습니다." });
  }

  const cookie = makeSessionCookie(expectedUser);
  return jsonResponse(200, { ok: true }, { "Set-Cookie": cookie });
};
