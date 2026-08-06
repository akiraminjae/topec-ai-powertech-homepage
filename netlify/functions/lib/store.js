const { getStore } = require("@netlify/blobs");

// Not a secret value — kept only as a fallback for manual siteID+token auth
// (see below).
const SITE_ID = "08d8e8f7-22a1-46c3-b436-8cd9fd3a1f64"; // topec-ai-powertech Netlify project ID

function contentStore() {
  // When a Netlify Function runs on Netlify's own infrastructure, the
  // platform automatically injects the credentials `getStore(name)` needs —
  // no manual siteID/token required. We only fall back to a manual
  // siteID+token (via NETLIFY_BLOBS_TOKEN, a personal access token) if that
  // automatic wiring isn't available for some reason.
  const token = process.env.NETLIFY_BLOBS_TOKEN;
  if (token) {
    return getStore({ name: "cms-content", siteID: SITE_ID, token });
  }
  return getStore("cms-content");
}

module.exports = { contentStore };
