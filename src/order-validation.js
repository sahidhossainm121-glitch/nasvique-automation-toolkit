// n8n Code node, Run Once for All Items. No personal information is required.
return $input.all().map(({ json }) => {
  const issues = [];
  if (typeof json.sku !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(json.sku)) issues.push('INVALID_SKU');
  if (!Number.isSafeInteger(json.quantity) || json.quantity < 1 || json.quantity > 10000) issues.push('INVALID_QUANTITY');
  if (!Number.isSafeInteger(json.unitPriceMinor) || json.unitPriceMinor < 0) issues.push('INVALID_UNIT_PRICE');
  const total = json.quantity * json.unitPriceMinor;
  if (!issues.length && !Number.isSafeInteger(total)) issues.push('TOTAL_OUT_OF_RANGE');
  return { json: { sku: typeof json.sku === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(json.sku) ? json.sku : null, valid: issues.length === 0, errors: issues, totalMinor: issues.length === 0 ? total : null } };
});
