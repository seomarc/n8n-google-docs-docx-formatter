#!/bin/bash

# DocxAPI — cURL example
# Generates a .docx file from Markdown content

# Replace with your API key
API_KEY="sk_live_YOUR_API_KEY"

# --- Markdown to .docx (binary file) ---
curl -X POST https://api.searchops.io/v1/generate \
  -H "Content-Type: application/json" \
  -H "x-api-key: $API_KEY" \
  -d '{
    "input": "markdown",
    "content": "# Monthly Report\n\n## Summary\n\nTotal revenue: **$12,450**\n\n| Month | Revenue |\n|-------|--------|\n| Jan | $4,200 |\n| Feb | $3,800 |\n| Mar | $4,450 |\n\n### Notes\n\n- Target achieved in all months\n- **12%** growth vs previous quarter",
    "format": "file"
  }' \
  --output report.docx

echo "Generated: report.docx"

# --- HTML to .docx (binary file) ---
# curl -X POST https://api.searchops.io/v1/generate \
#   -H "Content-Type: application/json" \
#   -H "x-api-key: $API_KEY" \
#   -d '{
#     "input": "html",
#     "content": "<h1>Proposal</h1><p>Dear client,</p><table><tr><th>Item</th><th>Value</th></tr><tr><td>Development</td><td>$15,000</td></tr></table>",
#     "format": "file"
#   }' \
#   --output proposal.docx

# --- Markdown to download URL (valid 24h) ---
# curl -X POST https://api.searchops.io/v1/generate \
#   -H "Content-Type: application/json" \
#   -H "x-api-key: $API_KEY" \
#   -d '{
#     "input": "markdown",
#     "content": "# Quick Test\n\nHello world!",
#     "format": "url"
#   }'
