/**
 * DocxAPI — Node.js example
 * Generates a .docx file from Markdown, HTML, or JSON content
 */

import { writeFileSync } from 'node:fs';

const API_KEY = 'sk_live_YOUR_API_KEY';
const API_URL = 'https://api.searchops.io/v1/generate';

// --- Example 1: Markdown to .docx file ---
async function markdownToDocx() {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
    body: JSON.stringify({
      input: 'markdown',
      content: `# Monthly Report

## Summary

Total revenue: **$12,450**

| Month | Revenue |
|-------|---------|
| Jan   | $4,200  |
| Feb   | $3,800  |
| Mar   | $4,450  |

### Notes

- Target achieved in all months
- **12%** growth vs previous quarter`,
      format: 'file',
    }),
  });

  if (!res.ok) {
    console.error('Error:', await res.json());
    return;
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  writeFileSync('report.docx', buffer);
  console.log(`Generated: report.docx (${buffer.length} bytes)`);
}

// --- Example 2: HTML to .docx file ---
async function htmlToDocx() {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
    body: JSON.stringify({
      input: 'html',
      content: `
        <h1>Commercial Proposal</h1>
        <p>Dear client,</p>
        <p>Please find below our proposal for project <strong>XYZ</strong>.</p>
        <table>
          <tr><th>Item</th><th>Value</th></tr>
          <tr><td>Development</td><td>$15,000</td></tr>
          <tr><td>Maintenance</td><td>$2,000/mo</td></tr>
        </table>
        <p>Best regards,<br><em>SearchOps Team</em></p>
      `,
      format: 'file',
    }),
  });

  if (!res.ok) {
    console.error('Error:', await res.json());
    return;
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  writeFileSync('proposal.docx', buffer);
  console.log(`Generated: proposal.docx (${buffer.length} bytes)`);
}

// --- Example 3: Markdown to download URL ---
async function markdownToUrl() {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
    body: JSON.stringify({
      input: 'markdown',
      content: '# Quick Test\n\nHello world!',
      format: 'url',
    }),
  });

  const data = await res.json();
  console.log('Download URL (valid 24h):', data.data);
  console.log('Generation time:', data.generation_time_ms + 'ms');
}

// Run
await markdownToDocx();
// await htmlToDocx();
// await markdownToUrl();
