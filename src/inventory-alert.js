// n8n Code node, Run Once for All Items. Read-only decision support.
return $input.all().map(({ json }) => {
  const sku = typeof json.sku === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(json.sku) ? json.sku : null;
  const count = json.available;
  const threshold = json.threshold;
  const valid = sku !== null && Number.isSafeInteger(count) && count >= 0 && Number.isSafeInteger(threshold) && threshold >= 0;
  return { json: { sku, status: !valid ? 'INVALID_INPUT' : count === 0 ? 'OUT_OF_STOCK' : count <= threshold ? 'LOW_STOCK' : 'OK', available: valid ? count : null, threshold: valid ? threshold : null } };
});
