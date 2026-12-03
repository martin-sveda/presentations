/* eslint test/no-import-node-test: off */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const pdf = fileURLToPath(new URL('../../../dist/2026-12-02-ai-lessons/2026-12-02-ai-lessons.pdf', import.meta.url))
// Raw order keeps columns separate; PDF text spacing varies with font size.
const normalize = text => text.replace(/\s+/g, '')
const pages = execFileSync('pdftotext', ['-raw', pdf, '-'], { encoding: 'utf-8' })
  .split('\f')
  .slice(0, -1)
  .map(normalize)

test('prints a complete labeled opening exchange rather than a clipped replay viewport', () => {
  const chat = pages.find(page => page.includes(normalize('Here comes the excitement')))
  assert.ok(chat, 'PDF is missing the chat slide')
  assert.ok(chat.includes(normalize('Review this example firmware plan before we change the code.')))
  assert.ok(chat.includes(normalize('I\'ll start by checking the timing and acceptance criteria.')))
  assert.ok(chat.includes(normalize('First two entries · Static PDF excerpt')))
  assert.ok(!chat.includes(normalize('Ask Copilot')))
  assert.ok(!chat.includes(normalize('Completed excerpt')))
})
