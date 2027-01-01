// I used Node 22.22.3, @modelcontextprotocol/sdk 1.30.0 and Zod 4.5.4.
// In a fresh local folder with those dependencies, run: node one-page.mjs
// No network connection or API key is required to run this example.
import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { z } from 'zod'

const examples = {
  kbd: '<kbd>F1</kbd>',
  samp: '<samp>File not found</samp>'
}
const inputSchema = { tag: z.enum(['kbd', 'samp']) }
const size = value => Buffer.byteLength(JSON.stringify(value), 'utf8')

async function lookUp({ extraTool = false, wholePage = false, tags = ['kbd'] } = {}) {
  const server = new McpServer({ name: 'my-book', version: '1.0.0' })
  const client = new Client({ name: 'my-reader', version: '1.0.0' })
  const [reader, book] = InMemoryTransport.createLinkedPair()
  const calls = []
  server.registerTool('html_example', {
    description: 'Find an example for an HTML tag.',
    inputSchema
  }, ({ tag }) => {
    calls.push(tag)
    const text = wholePage ? Object.values(examples).join('\n') : examples[tag]
    return { content: [{ type: 'text', text }] }
  })
  if (extraTool) {
    server.registerTool('css_example', {
      description: 'Find an example for a CSS property.',
      inputSchema: { property: z.literal('color') }
    }, () => {
      throw new Error('Who asked for CSS?')
    })
  }

  try {
    await server.connect(book)
    await client.connect(reader)
    const catalogue = await client.listTools()
    assert.equal(catalogue.tools.length, extraTool ? 2 : 1)
    assert.deepEqual(calls, [])
    const results = []
    const lines = []
    for (const tag of tags) {
      const result = await client.callTool({
        name: 'html_example',
        arguments: { tag }
      })
      assert.ok(!result.isError)
      assert.equal(result.content.length, 1)
      const [{ type, text }] = result.content
      assert.equal(type, 'text')
      assert.ok(text.split('\n').includes(examples[tag]))
      results.push(result)
      lines.push(text)
    }
    assert.deepEqual(calls, tags)
    return { catalogue, results, lines }
  } finally {
    await client.close()
    await server.close()
  }
}

const entry = await lookUp()
const withCSS = await lookUp({ extraTool: true })
const page = await lookUp({ wholePage: true })
const both = await lookUp({ tags: ['kbd', 'samp'] })

assert.deepEqual(entry.results, withCSS.results)
assert.deepEqual(entry.catalogue, page.catalogue)
assert.deepEqual(page.catalogue, both.catalogue)
assert.deepEqual(entry.lines, [examples.kbd])
assert.deepEqual(both.lines, [examples.kbd, examples.samp])
assert.deepEqual(page.lines, [both.lines.join('\n')])

// These are client-side result objects, not requests, wire traffic or model tokens.
for (const { catalogue, results, lines } of [entry, withCSS, page, both]) {
  const bytes = results.map(size)
  console.log({
    tools: catalogue.tools.map(tool => tool.name),
    catalogueBytes: size(catalogue),
    resultBytes: bytes,
    totalResultBytes: bytes.reduce((sum, n) => sum + n, 0),
    textBytes: lines.map(line => Buffer.byteLength(line, 'utf8')),
    lines
  })
}
