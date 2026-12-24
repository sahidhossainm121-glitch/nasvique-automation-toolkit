# NASVIQUE Automation Toolkit

**Release candidate 0.1.0 • Synthetic examples only**

A small credential-free toolkit for developers who want safer, predictable e-commerce automation in n8n. It provides reusable validation and monitoring primitives rather than a live shop integration. No external API, customer dataset, real price, business workflow, credentials or production account is included.

## Features

| Template | Purpose | Inputs |
|---|---|---|
| Order validation | Validate SKU, quantity and integer minor-unit pricing | sku, quantity, unitPriceMinor |
| Inventory status | Detect out-of-stock, low-stock and invalid inputs | sku, available, threshold |
| Safe error summary | Produce an allowlisted summary without raw event payloads | component, code, severity |

Amounts are generic minor currency units; tax, shipping and discounts are intentionally not calculated. Error summaries intentionally do not retain raw messages, headers, stack traces or arbitrary identifiers.

## Quick start

1. Install Node.js 20 or later.
2. Run `npm test` in this folder (no dependencies).
3. In a separate n8n test workspace, import one JSON file from `workflows/`.
4. Inspect the nodes, keep it inactive, and run manually with the provided synthetic data.
5. Review the output before adapting it. Do not connect live accounts or credentials without a separate security review.

Run `npm run build` to regenerate the sample workflows after editing their code in `src/`. The generated UUIDs may change. The local tests exercise the code-node bodies in a simulated runtime; actual n8n import and execution have not been verified. Node compatibility and security should be reviewed against the target n8n version.

## Contributing

See CONTRIBUTING.md. Useful initial contributions include more edge-case tests, compatible n8n version testing, documentation corrections, and additional credential-free generic examples. Real contributions are welcome; artificial activity or unverifiable adoption statistics are not.

## Status and licensing

This is an initial release candidate. Public usage, external contributors, criticality, and program eligibility have not been established. The MIT license applies only to this new toolkit, not to existing NASVIQUE workflows or proprietary material.
