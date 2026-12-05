import { readFileSync } from 'node:fs'

import { describe, expect, it, vi } from 'vitest'
import { parse } from 'yaml'

const workflow = parse(readFileSync('.github/workflows/github-content-translator.yml', 'utf8'))
const script = workflow.jobs.translate.steps[0].with.script
const runScript = new (Object.getPrototypeOf(async () => {}).constructor)(
  'context',
  'core',
  'github',
  'fetch',
  'process',
  script
)

function apiResponse(result: object | string, stopReason = 'end_turn') {
  const text = typeof result === 'string' ? result : JSON.stringify(result)
  return Response.json({ stop_reason: stopReason, content: [{ type: 'text', text }] })
}

function runTranslation(body: string, responses: Response[], event: { action?: string; previousBody?: string } = {}) {
  const update = vi.fn()
  const requests: { title: string; body: string }[] = []
  const fetch = vi.fn(async (_url: string, init: RequestInit) => {
    const request = JSON.parse(String(init.body))
    requests.push(JSON.parse(request.messages[0].content).target)
    const response = responses.shift()
    if (!response) throw new Error('Unexpected translation request')
    return response
  })
  const result = runScript(
    {
      eventName: event.action ? 'issue_comment' : 'issues',
      repo: { owner: 'CherryHQ', repo: 'cherry-studio' },
      payload: {
        action: event.action ?? 'opened',
        issue: { number: 42, title: '标题', body },
        comment: { id: 5, body },
        changes: { body: { from: event.previousBody } }
      }
    },
    { info: vi.fn(), startGroup: vi.fn(), endGroup: vi.fn() },
    { rest: { issues: { update, updateComment: update } } },
    fetch,
    { env: { ANTHROPIC_API_KEY: 'test-key', ANTHROPIC_MODEL: 'test-model' } }
  )
  return { result, requests, update }
}

describe('GitHub Content Translator workflow', () => {
  it('retries truncated pieces and publishes one complete translation with the original text', async () => {
    const first = '第一段需要翻译。'.repeat(200)
    const second = '第二段需要翻译。'.repeat(200)
    const third = 'This section is already English.'
    const body = [first, second, third].join('\n\n')
    const translated = (original: string, translation: string, title: string | null = null) =>
      apiResponse({
        should_update: true,
        translated_title: title,
        translated_body: translation,
        original_body: original
      })
    const { result, requests, update } = runTranslation(body, [
      apiResponse('{"should_update":true,"translated_body":"', 'max_tokens'),
      translated(first, 'First translated section.', 'Title'),
      apiResponse('{"translated_body":"', 'max_tokens'),
      translated(second, 'Second translated section.'),
      apiResponse({ should_update: false })
    ])

    await result
    expect(requests).toEqual([
      { kind: 'issue', issueNumber: 42, title: '标题', body },
      { kind: 'issue', issueNumber: 42, title: '标题', body: first },
      { kind: 'issue', issueNumber: 42, title: '', body: [second, third].join('\n\n') },
      { kind: 'issue', issueNumber: 42, title: '', body: second },
      { kind: 'issue', issueNumber: 42, title: '', body: third }
    ])
    expect(update).toHaveBeenCalledExactlyOnceWith({
      owner: 'CherryHQ',
      repo: 'cherry-studio',
      issue_number: 42,
      title: 'Title',
      body: [
        '> This issue was translated automatically.',
        '',
        'First translated section.',
        '',
        'Second translated section.',
        '',
        third,
        '',
        '---',
        '<details>',
        '<summary>Original Content</summary>',
        '',
        body,
        '</details>'
      ].join('\n')
    })
  })

  it('keeps fenced code together and reports the exact piece if it cannot be split further', async () => {
    const prose = '第一段译文。'
    const code = ['```json', '{', '', '  "name": "not a paragraph boundary"', '}', '```'].join('\n')
    const { result, requests, update } = runTranslation([prose, code].join('\n\n'), [
      apiResponse('', 'max_tokens'),
      apiResponse({ should_update: false }),
      apiResponse('', 'max_tokens')
    ])

    await expect(result).rejects.toThrow(`Translation chunk 1.2 (${code.length} characters)`)
    expect(requests.map((request) => request.body)).toEqual([[prose, code].join('\n\n'), prose, code])
    expect(update).not.toHaveBeenCalled()
  })

  it('does not split a fenced code block inside a list item', async () => {
    const body = ['1. Example', '    ```text', '    first section', '', '    second section', '    ```'].join('\n')
    const { result, requests, update } = runTranslation(body, [apiResponse('', 'max_tokens')])

    await expect(result).rejects.toThrow(`Translation chunk 1 (${body.length} characters)`)
    expect(requests.map((request) => request.body)).toEqual([body])
    expect(update).not.toHaveBeenCalled()
  })

  it('keeps a short no-update result to one request', async () => {
    const { result, requests, update } = runTranslation('Already English.', [apiResponse({ should_update: false })])
    await result
    expect(requests).toHaveLength(1)
    expect(update).not.toHaveBeenCalled()
  })

  it('skips edits emitted by the translator itself', async () => {
    const { result, requests, update } = runTranslation(
      '> This comment was translated automatically.\n\n<summary>Original Content</summary>',
      [],
      { action: 'edited', previousBody: '原文' }
    )
    await result
    expect(requests).toHaveLength(0)
    expect(update).not.toHaveBeenCalled()
  })
})
