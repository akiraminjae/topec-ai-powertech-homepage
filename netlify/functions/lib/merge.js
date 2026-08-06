function isPlainObject(v) {
  return v && typeof v === "object" && !Array.isArray(v);
}

// Arrays are replaced wholesale (not merged) so list add/remove/reorder works;
// plain objects are merged key by key so partial saves don't wipe unrelated fields.
function deepMerge(base, override) {
  if (Array.isArray(override)) return override;
  if (isPlainObject(base) && isPlainObject(override)) {
    const out = Object.assign({}, base);
    Object.keys(override).forEach((key) => {
      out[key] = deepMerge(base[key], override[key]);
    });
    return out;
  }
  return override === undefined ? base : override;
}

module.exports = { deepMerge };
