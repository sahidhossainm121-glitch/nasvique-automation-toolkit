// n8n Code node, Run Once for All Items. Only explicitly allowed fields are emitted.
// Omitting raw messages, payloads, customer data, stack traces, and headers is intentional.
const allowedComponents = new Set(['orders', 'inventory', 'payments', 'shipping', 'workflow']);
const allowedCodes = new Set(['TIMEOUT', 'RATE_LIMIT', 'VALIDATION_ERROR', 'AUTH_ERROR', 'UNKNOWN']);
return $input.all().map(({ json }) => ({
  json: {
    component: allowedComponents.has(json.component) ? json.component : 'workflow',
    code: allowedCodes.has(json.code) ? json.code : 'UNKNOWN',
    severity: ['INFO', 'WARN', 'ERROR'].includes(json.severity) ? json.severity : 'ERROR'
  }
}));
