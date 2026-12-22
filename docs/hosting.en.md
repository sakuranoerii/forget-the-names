# Run FTN from an agent or application

[Project home](../README.en.md) · [Manual walkthrough](../examples/README.en.md) · [Agent instructions](../SKILL.md) · [English translation](SKILL.en.md) · [Tool schema](cognition_spark.schema.json)

Your host keeps the research question, calls a model, and stores the replies. FTN selects research material and prepares the prompts for each stage. A model that reads Chinese can respond in English. If you ask for English, keep the review’s final decision line in its requested format.

## Choose an entry point

- **Registered tool.** If your host provides `cognition_spark`, call it directly with the actions below. For DeepSeek Harness, follow the [plugin quick start](../dsh-cognition-profile/README.md).
- **JavaScript.** Use Node.js 22 or later. Copy `forget-the-names-core-1.0.1.tgz` from the distribution’s `dist/` folder or the release assets to your application directory. Run `npm install --offline --ignore-scripts --no-audit ./forget-the-names-core-1.0.1.tgz`. No model client is included. If you already have the source tree, save the example below as `host.mjs` in its root and replace the package import with `import { createSparkTool } from './dsh-cognition-profile/lib/exploration.js'`. No installation is needed for this path.
- **Command line.** From the source root run `node dsh-cognition-profile/scripts/explore.mjs < request.json`. Supply a UTF-8 JSON object with at least `brief`. Each call starts a new process. Repeat the exact question, seed, and selection settings on every call. Omit `session_token`. The separate [manual script](../examples/README.en.md) handles the files for you.

## Who sees which messages?

FTN returns separate prompts. Your host decides which messages, attachments, and earlier conversations each model call can see. The `session_token` keeps the selected team and related settings available within the process. Save the exact question, attachments and drafts yourself. Even punctuation can change the selection on replay. The token does not restore chats or check that the drafts are complete.

In an ongoing project, common observations and earlier attempts can help all authors. To get independent first impressions, withhold the other drafts until review. With one shared chat, disclose that later authors could read earlier work. For a [controlled comparison](../eval/README.md#evaluation-guide), isolate groups and agree on the same revision policy for both teams in advance.

## Instructions for the host

Use the user’s original wording as `brief`. Preserve uncertainty in the question. If you have supporting text, pass it as `material` at the first stage and keep a copy. Only the first round receives it automatically. Supply any evidence needed later to the relevant chats, subject to sharing permissions. If you enable sampling, check `injection.dropped` for missing passages, including any exceptions in the appendices. Use the default hidden identities and automatic selection unless the user asks otherwise. With the bundled materials, automatic selection draws on 65 full profiles. The 182 candidates available for manual selection also include 117 represented by source cards alone. A missing quotation in the runtime summary leaves `quote` empty. Use `eid` to find the corresponding entry on the source card before citing it.

1. **Draft.** Call `render`. Give each item in `isolated_packets` its own context. Send only its `prompt` to that context. Keep the full answer and its `slot` number. If your host cannot isolate contexts, tell the reader that the drafts shared a context.
2. **Review.** Call `act2` with `act1_outputs` in slot order, even if replies arrived out of order. Give the returned `prompt` to a fresh context and save its entire response, including the last line.
3. **Revisit.** Call `act3` with that response as `act2_critique`. Follow the returned `packets`. Check the decision before dispatch. A successful `converged: true` means no revision is needed. To check an earlier argument, return the prompt to the original author’s chat. If the history is missing or truncated, supply that author’s draft and any necessary source material. The revision prompt omits both. For a fresh attempt, you can send the prompt alone to a new chat, though the author then cannot verify the original wording. For an independent check, give a packet marked `is_closure_swap` a new chat, even though it uses the same slot number as the reviewer.
4. **Synthesize.** Call `synthesize` with the drafts, complete review, and any revisions in packet order. If you set `target_slots` in a command-line request for revisions, repeat the same author slots here. An independent check follows the author replies and is selected by the review decision. Give the final `prompt` to a fresh context. Check claims against the evidence before using the answer. Save the original drafts so that useful leads omitted from the summary remain accessible.

Within a single process, reuse the tool instance, original `brief` and token from `render`. When you submit revisions, FTN checks the question, review and reply count against the latest `act3` dispatch for that token, if available. This lets it label each revision by its assigned slot. For revisions, check `revision_routing` in the response. A label can come from the dispatch record (`dispatched`) or the expected route (`expected`). If the source is `unknown`, check your records before submitting the prompt. It cannot detect replies in the wrong order. Keep routing metadata and receipts out of the authors’ contexts. If a call returns `ok: false`, inspect `code` and `error` before continuing.

## A minimal JavaScript host

This example returns revisions to the original authors’ chats. Implement `ask(key, prompt)` as an asynchronous function that returns the full reply as a string. Create a chat for each new key and reuse it when the key repeats. Each run has its own tool instance and uses seed `42` to match the manual walkthrough. The core defaults to `0` when the seed is omitted.

By default the example sends each prompt unchanged. For English replies, `await explore(question, ask, { english: true })` appends a language request to each message. The example stops before dispatch if the review has no recognizable decision or requests revisions without naming the authors. Ask the reviewer to end with one plain line, without backticks. For example, to return only Draft 2, use a line like this. To return all drafts, replace `思维视角 2` with `全部`. If `act3` reports `invalid_verdict_format`, check that the reviewer intended the decision, then remove the enclosing backticks and retry.

```text
CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: Check whether the fixed background cancels.
```

```js
import { createSparkTool } from 'forget-the-names-core'

export async function explore(brief, ask, { english = false } = {}) {
  const tool = createSparkTool()
  const run = crypto.randomUUID()
  const instruction = 'Write your response in English. If the prompt asks for a final decision line, keep that line in the exact format requested, including its Chinese field labels, decision code, and any required slot numbers.'
  const send = (key, prompt) =>
    ask(run + '/' + key, english ? prompt + '\n\n' + instruction : prompt)
  let token
  async function call(action, inputs = {}) {
    const response = await tool.execute({ brief, seed: 42, action, ...inputs,
      ...(token ? { session_token: token } : {}) })
    if (!response.ok) throw new Error(response.error || response.code)
    return response
  }

  const first = await call('render')
  token = first.session_token
  const slots = [...first.isolated_packets].sort((a, b) => a.slot - b.slot)
  const drafts = await Promise.all(slots.map(p => send('draft-' + p.slot, p.prompt)))
  const review = await call('act2', { act1_outputs: drafts })
  const critique = await send('review', review.prompt)
  const next = await call('act3', { act2_critique: critique })
  if (next.verdict.status === 'unspecified' ||
      (next.verdict.status === 'chalk_return_required' && !next.verdict.target_slots.length)) {
    throw new Error('Check the final decision line in the review chat.')
  }
  const revisions = await Promise.all(next.packets.map(p =>
    send((p.is_closure_swap ? 'check-' : 'draft-') + p.slot, p.prompt)))
  const final = await call('synthesize', {
    act1_outputs: drafts, act2_critique: critique, act3_outputs: revisions
  })
  const answer = await send('synthesis', final.prompt)
  return { drafts, critique, revisions, answer }
}
```

The default round takes five model replies plus one per revision or additional check. FTN does not run the proposed experiments or verify proofs. For optional assistance, context limits, errors, and replay, see the [core reference](../CORE.md) or [integration guide](../INTEGRATION.md), both primarily in Chinese.
