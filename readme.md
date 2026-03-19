# n8n Google Docs Docx Formatter

Generate formatted `.docx` files from your n8n workflows and upload them to Google Docs or Google Drive — with headings, tables, images, bold, lists, and professional formatting preserved.

Send Markdown, HTML, or JSON through a single HTTP Request node. Get back a ready-to-use Word document.

**No code. No templates. No Google Docs API headaches.**

## The problem

n8n's Google Docs node inserts plain text only. If you pass Markdown or HTML content to a Google Doc, it shows up as raw unformatted text. Headings don't render. Tables break. Bold and italic disappear.

The Google Docs API requires complex batch update requests with character-level offsets for every formatting operation. A simple document with a heading, two paragraphs, and a table can require 20+ individual API calls — each one breaking if the content length changes.

Common issues n8n users face with Google Docs formatting:

- HTML inserted into Google Docs appears as plain text
- Markdown headings (H1, H2, H3) don't get formatted
- Tables lose structure and alignment
- LLM output comes out as a wall of unformatted text
- Google Docs API OAuth setup is complex and fragile
- Find-and-replace templates can't handle dynamic content

## The solution

Instead of fighting the Google Docs API, generate a properly formatted `.docx` file and upload it to Google Drive. Google Drive automatically converts `.docx` to Google Docs format with all formatting intact.

This workflow uses [DocxAPI](https://api.searchops.io/) to convert your content to `.docx` in one HTTP request, then uploads the result to Google Drive as a formatted Google Doc.

```
[Your data] → [HTTP Request: DocxAPI] → [Google Drive: Upload .docx] → Formatted Google Doc
```

## Quick start

### 1. Get your free API key

Go to [api.searchops.io](https://api.searchops.io/), sign in with Google, and create an API key.

### 2. Import the demo workflow

Copy the JSON below and paste it into your n8n canvas (`Ctrl+V` or `Cmd+V`):

```json
{
  "nodes": [
    {
      "parameters": {
        "method": "POST",
        "url": "https://api.searchops.io/v1/generate",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            {
              "name": "x-api-key",
              "value": "sk_live_YOUR_KEY_HERE"
            }
          ]
        },
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "{\n  \"input\": \"markdown\",\n  \"content\": \"# Monthly Report\\n\\n## Summary\\n\\nTotal revenue: **$62,250**\\n\\n| Month | Revenue |\\n|-------|--------|\\n| Jan | $21,000 |\\n| Feb | $19,000 |\\n| Mar | $22,250 |\\n\\n### Notes\\n\\n- Target met every month\\n- **12%** growth vs previous quarter\",\n  \"format\": \"file\"\n}",
        "options": {
          "response": {
            "response": {
              "responseFormat": "file"
            }
          }
        }
      },
      "name": "DocxAPI - Generate Document",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [460, 300]
    }
  ],
  "connections": {}
}
```

### 3. Replace the API key

Change `sk_live_YOUR_KEY_HERE` to your actual key from the dashboard.

### 4. Connect to Google Drive

Add a **Google Drive** node after the HTTP Request node. Configure it to upload the binary output as a file. Google Drive will automatically convert the `.docx` to a formatted Google Doc.

## Supported input formats

### Markdown to Google Docs

Send Markdown content and get a formatted document with proper heading hierarchy, tables, emphasis, and lists.

```json
{
  "input": "markdown",
  "content": "# Project Proposal\n\n## Overview\n\nThis document outlines the **Q2 deliverables** for the engineering team.\n\n| Milestone | Deadline | Status |\n|-----------|----------|--------|\n| Phase 1 | April 15 | On track |\n| Phase 2 | May 30 | Pending |\n\n### Key objectives\n\n- Launch new API endpoints\n- Migrate legacy database\n- Complete security audit",
  "format": "file"
}
```

This is ideal for converting LLM and AI agent output into formatted Google Docs. Most language models (GPT, Claude, Gemini, LLaMA) output Markdown by default — DocxAPI turns that into a professional document.

### HTML to Google Docs

If your n8n workflow produces HTML content (from template engines, web scraping, or email nodes), send it directly.

```json
{
  "input": "html",
  "content": "<h1>Service Agreement</h1><p>This agreement is entered into by <strong>Acme Corp</strong> and the client.</p><h2>Scope of Work</h2><ul><li>Website redesign</li><li>SEO optimization</li><li>Monthly reporting</li></ul><table><tr><th>Service</th><th>Monthly Cost</th></tr><tr><td>Development</td><td>$5,000</td></tr><tr><td>Maintenance</td><td>$1,200</td></tr></table>",
  "format": "file"
}
```

Tables, headings, bold, italic, lists, and links are all preserved in the output `.docx`.

### JSON to Google Docs

Send structured data and let DocxAPI build the document.

```json
{
  "input": "json",
  "content": "[{\"type\":\"heading\",\"level\":1,\"text\":\"Invoice #1042\"},{\"type\":\"paragraph\",\"text\":\"Date: March 18, 2026\"},{\"type\":\"table\",\"headers\":[\"Item\",\"Qty\",\"Price\"],\"rows\":[[\"Consulting\",\"10h\",\"$1,500\"],[\"Development\",\"40h\",\"$6,000\"]]},{\"type\":\"paragraph\",\"text\":\"**Total: $7,500**\"}]",
  "format": "file"
}
```

## Response formats

| `format` value | What you get | Best for |
|----------------|-------------|----------|
| `file` | Binary `.docx` file | n8n workflows → Google Drive, Gmail, Telegram, Webhook |
| `url` | Download link (valid 24h) | Sharing via chat, SMS, or notifications |
| `base64` | JSON with base64-encoded file | Programmatic processing in code nodes |

For n8n, always use `"format": "file"` and set the HTTP Request node response type to **File**.

## n8n workflow examples

### Markdown → .docx → Google Drive

```
[Trigger] → [Set/Code node: build markdown] → [HTTP Request: DocxAPI] → [Google Drive: Upload]
```

### LLM output → formatted Google Doc

```
[Trigger] → [OpenAI/Claude node] → [HTTP Request: DocxAPI] → [Google Drive: Upload] → [Gmail: Send link]
```

Use the expression `{{ $json.output }}` or `{{ $json.message.content }}` in the HTTP Request body to pass the LLM output as content:

```json
{
  "input": "markdown",
  "content": "{{ $json.output }}",
  "format": "file"
}
```

### Form submission → contract → email

```
[Webhook/Form Trigger] → [HTTP Request: DocxAPI] → [Gmail: Send with attachment]
```

Build the contract content dynamically:

```json
{
  "input": "markdown",
  "content": "# Service Contract\n\nClient: **{{ $json.client_name }}**\n\nProject: {{ $json.project_name }}\n\nValue: **{{ $json.amount }}**/month\n\nStart date: {{ $json.start_date }}",
  "format": "file"
}
```

### HTML report → .docx → Google Drive

```
[Schedule Trigger] → [HTTP Request: fetch data] → [Code node: build HTML] → [HTTP Request: DocxAPI] → [Google Drive: Upload]
```

## Test with cURL

Verify everything works before building your workflow:

```bash
curl -X POST https://api.searchops.io/v1/generate \
  -H "Content-Type: application/json" \
  -H "x-api-key: sk_live_your_key_here" \
  -d '{"input":"markdown","content":"# Test Document\n\nThis is a **formatted** document.\n\n| Column A | Column B |\n|----------|----------|\n| Value 1 | Value 2 |","format":"file"}' \
  --output test.docx
```

Open `test.docx` in Word or Google Docs. If you see a formatted heading, bold text, and a table — it works.

## API reference

**Endpoint:** `POST https://api.searchops.io/v1/generate`

**Headers:**

| Header | Value |
|--------|-------|
| `Content-Type` | `application/json` |
| `x-api-key` | Your API key (`sk_live_...`) |

**Body parameters:**

| Parameter | Required | Type | Description |
|-----------|:--------:|------|-------------|
| `input` | Yes | string | `markdown`, `html`, or `json` |
| `content` | Yes | string | The content to convert to `.docx` |
| `format` | No | string | `file`, `base64`, or `url` (default: `base64`) |

**Response (when format is `file`):** Binary `.docx` file

**Response (when format is `base64`):**

```json
{
  "status": "success",
  "format": "base64",
  "data": "UEsDBBQAAAAI...",
  "pages": 3,
  "generation_time_ms": 50
}
```

## What formatting is supported

DocxAPI handles all standard document formatting:

- **Headings:** H1 through H6 with proper hierarchy
- **Text styles:** Bold, italic, underline, strikethrough, inline code
- **Tables:** With headers, alignment, borders, and cell content
- **Lists:** Ordered (numbered) and unordered (bullet) lists, including nested lists
- **Images:** Embedded via URL with controlled sizing
- **Links:** Clickable hyperlinks
- **Horizontal rules:** Section dividers
- **Code blocks:** Monospaced formatted code sections
- **Block quotes:** Indented quotation blocks
- **Headers and footers:** With page numbers and dynamic text

## Why .docx instead of Google Docs API

| Approach | Formatting | Setup | Dynamic content | Tables | Maintenance |
|----------|:---------:|:-----:|:--------------:|:------:|:-----------:|
| Google Docs API (batch updates) | Partial | Complex OAuth + offset math | Fragile | Very difficult | High |
| Google Docs template + find/replace | Static only | Medium | Limited | No | Medium |
| HTML-to-Google-Docs (Firebase) | Partial | Deploy + maintain cloud function | Good | Partial | High |
| **DocxAPI → Google Drive upload** | **Full** | **One HTTP node** | **Full** | **Full** | **None** |

Google Drive converts `.docx` to Google Docs with perfect formatting. Instead of wrestling with the Docs API, let the upload handle the conversion.

## FAQ

**Does it work with n8n Cloud?**
Yes. It's a standard HTTP Request — works with self-hosted n8n, n8n Cloud, or any HTTP client.

**Does it work with Make/Zapier?**
Yes. Any tool that can send an HTTP POST request works.

**What happens to my data?**
Content is processed in memory and discarded immediately after the `.docx` is generated. Nothing is stored.

**Can I convert the .docx to PDF?**
Not yet — PDF support is on the roadmap. For now, you can upload the `.docx` to Google Drive and use Google's export-as-PDF feature.

**What about images in Markdown?**
Standard Markdown image syntax `![alt](url)` is supported. Images are embedded directly in the `.docx`.

**Is there a file size limit?**
Content up to 500KB (roughly 50+ pages) with sub-100ms response time.

## License

MIT

## Built by

[SearchOps](https://searchops.com.br) — SEO, automation, and developer tools.