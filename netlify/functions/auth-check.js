const { getSessionFromEvent, jsonResponse } = require("./lib/auth");

exports.handler = async function (event) {
  const session = getSessionFromEvent(event);
  if (!session) return jsonResponse(200, { ok: true, loggedIn: false });
  return jsonResponse(200, { ok: true, loggedIn: true, username: session.u });
};
