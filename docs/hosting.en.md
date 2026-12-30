# Run FTN from an agent or application

[Project home](../README.en.md) · [Manual walkthrough](../examples/README.en.md) · [Agent instructions](../SKILL.md) · [English translation](SKILL.en.md) · [Tool schema](cognition_spark.schema.json)

FTN 1.1.0 selects research material and prepares prompts locally. Your host calls a model, controls the context for each reply, stores the drafts and verifies the result. The default run needs five model replies, plus one per revision or independent check. The same model can handle all stages if it reads Chinese.

To test the handoffs without a model, run [the offline example](../examples/host-check.mjs) from the source root with Node.js 22 or later. It uses synthetic replies.

```sh
node examples/host-check.mjs
```

## Choose an entry point

| Environment | How to call FTN | How to continue a run |
| --- | --- | --- |
| Registered tool | Call `cognition_spark`. For DeepSeek Harness, see the [plugin quick start](../dsh-cognition-profile/README.md). If you receive rendered text blocks, parse the JSON in the last block. | In the same process and module instance, send the original `brief` and the `session_token` from `render` on later calls. |
| JavaScript | Call `await createSparkTool().execute(request)`. The [host example](#a-minimal-javascript-host) below reuses the tool. | Keep a separate token per run. Parallelize model calls within a stage. Finish one stage before starting the next. |
| Command line | From the source root, run `node dsh-cognition-profile/scripts/explore.mjs < request.json`. Send one UTF-8 JSON object per invocation. | Each call starts a new process. Omit `session_token`. Repeat the exact `brief`, seed and selection settings, using the same version and assets. The [manual script](../examples/README.en.md) manages files for you. |

With only the source tree, save the JavaScript example as `host.mjs` in its root and use `import { createSparkTool } from './dsh-cognition-profile/lib/exploration.js'`. No installation is needed. To use the package import as written, copy the core archive from the release assets to your application directory and run the following command.

```sh
npm install --offline --ignore-scripts --no-audit ./forget-the-names-core-1.1.0.tgz
```

## Instructions for the host

Pass the user’s question unchanged as `brief` on every call. Start with the default hidden identities and automatic selection. The core and CLI default to seed `0`. The manual walkthrough and the example below use `42`. Punctuation can change the selection. A seed controls FTN’s selection, independently of model sampling.

**Question and attachment.** Automatic selection uses `brief`. If the brief and selection settings stay the same, changing only `material` changes what the authors can read while leaving the selection unchanged. Put the user's own question in `brief` and supporting material in `material`. A broad brief is appropriate when the user wants the participants to choose a question. See the [two-attachment example](agent-index.md#when-the-question-comes-with-an-attachment).

**Back to a draft.** Keep each reply with the job that produced it, including its round and slot where applicable. If the user wants to pick up an idea that the synthesis dropped, look in the [saved replies](../examples/README.en.md#keep-your-records). Neither replaying the prompts nor reusing a selection token recovers the original replies.

Check `ok` before using any output. On failure read `code` or `kind` and the explanation in `message` or `error`. The CLI writes JSON to stdout on success (exit 0) and tool failure (exit 1). For an invalid JSON request or a nonempty token, read stderr (exit 2).

| Action | What to send with the question and session or replay settings | What the host does with the result |
| --- | --- | --- |
| `render` | Optional source text in `material` | Send each `isolated_packets[i].prompt` to a separate author. Save the full answer by `slot`, starting at 1. Use the actual packet count as N. |
| `act2` | `act1_outputs` with exactly N nonblank strings in slot order | Give `prompt` to a fresh reviewer. Keep the complete reply, including its final decision line. |
| `act3` | The complete review as `act2_critique` | Check the [decision](#review-decisions) before sending any `packets[i].prompt`. Keep every reply in packet order, including any independent check. |
| `synthesize` | The same drafts and review, plus `act3_outputs` if the assigned replies are complete | Check `host_warnings` and, for revisions, `revision_routing`. Give `prompt` to a fresh writer. Check claims against the evidence and retain the original drafts. |
| `assist` (optional) | A `slot` and `phase` of `bottleneck` or `review` | If `available` is true, send `items` to that context alone. After an independent check, include `act2_critique` on stateless calls to restore the checker at N+1. |

## Review decisions

Ask the reviewer to finish with **one plain text line** outside quotations and code fences. The backticks in the review prompt illustrate the choices. Omit them from the reply. Here are three alternatives.

```text
CONVERGED_AT_N_PLUS_1
CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: Check whether the fixed background cancels.
CLOSURE_SWAP_REQUIRED | 结构依据: The two readings use different time units.
```

- **Convergence.** If the top-level `act3.converged` is true, go straight to synthesis. The review decision alone does not establish that a claim is correct.
- **Author revision.** The second example returns Draft 2. Use `全部` in place of `思维视角 2` to ask every author. Return the prompt to the corresponding author’s chat to check the original draft. If history is unavailable, supply that author’s draft and the relevant evidence. The revision prompt includes the review and omits the draft and first-round attachment.
- **Independent check.** Use a fresh chat for `is_closure_swap: true`. It reuses slot N+1 but has a different researcher. To also request an author revision, set e.g. `target_slots: [2]` in the request. Keep the check decision line free of author targets.
- **Unclear decision.** Stop if `host_warnings` contains `confirm_targets`, even if FTN returned N packets. Have the reviewer clarify the decision or targets, then resubmit the entire review. For `invalid_verdict_format`, confirm the intended decision before removing any enclosing backticks.

An explicit nonempty `target_slots` overrides the author list, even after a convergence decision. Use only original author slots 1 through N. For stateless synthesis, repeat the **request** value. The returned `target_slots` can include N+1, which FTN adds separately.

When revisions are present, `revision_routing` reports how FTN labeled them. `dispatched` uses the latest successful `act3` for this token and checks the question, review and reply count. `expected` reconstructs a route from the review or explicit targets. For `unknown`, check your dispatch record before using the prompt. No route detects swapped replies of the same count. A new successful `render` or `act2` on the token clears the dispatch and checker. If you intentionally synthesize from drafts alone, disclose the missing review flagged by `host_warnings: ["missing_critique"]`.

## Who sees which messages?

The token keeps the team, seed, mode and visibility in memory. Save the original question, attachments, drafts, review, packet order and replies yourself. FTN does not restore chat history. Give an author only the assigned prompt and authorized context. The combined `text`, receipts, token and routing data belong in the host. If all authors share a chat, disclose that they can see earlier replies.

**Source text.** Only `render` includes `material` automatically. Supply relevant evidence separately at later stages if permitted. The default verbatim limit is 16,000 UTF-16 code units. Oversized input fails unless you explicitly allow sampling. To inspect coverage, pass `allow_sampling: false` for a full-text run or `true` for permitted sampling. Check `injection.dropped` for omitted ranges, especially exceptions and appendices. The limit applies to verbatim material, so measure the full prompt against the model’s context budget.

**Profiles and controls.** With the bundled assets, automatic selection draws from 65 full profiles. The 182 candidates available for manual selection include 117 represented by cards alone. To check a missing quotation, follow the runtime entry’s `eid` to its [source card](../dsh-cards/cards/00_索引.md). Hidden mode removes explicit labels while retaining the research experiences. The public API has no profile density switch. Passing `lens_density: "none"` or `lensDensity: "none"` does not disable profiles. For a [controlled comparison](../eval/README.md#evaluation-guide), prepare profile-free prompts separately. Isolate chats, files, memory and retrieval across groups. Keep profiles and research memories out of the blank and profile-free groups, and use the same revision policy for both collaboration groups.

## A minimal JavaScript host

Implement `ask(key, prompt)` as an asynchronous function that returns the full reply as a string. Create a chat for each new key and reuse it when the key repeats. This example returns ordinary revisions to their original authors. It accepts optional first-round material without sampling and adds the tool’s formatting reminder to the reviewer’s prompt. For English replies call `await explore(question, ask, { english: true })`.

```js
import { createSparkTool } from 'forget-the-names-core'

export async function explore(brief, ask, { english = false, seed = 42, material } = {}) {
  const tool = createSparkTool()
  const run = crypto.randomUUID()
  const language = english
    ? '\n\nWrite in English. Keep any final decision code, Chinese field labels and slot numbers in the requested format.'
    : ''
  async function send(key, prompt) {
    const reply = await ask(run + '/' + key, prompt + language)
    if (typeof reply !== 'string' || !reply.trim()) throw new Error('Empty reply for ' + key)
    return reply
  }

  let token
  async function call(action, inputs = {}) {
    const response = await tool.execute({ brief, action, ...inputs,
      ...(token ? { session_token: token } : { seed }) })
    if (!response.ok) {
      throw new Error(`${response.code ?? response.kind}: ${response.message ?? response.error}`)
    }
    if (response.host_warnings?.length) throw new Error(response.host_warnings.join(', '))
    return response
  }

  const first = await call('render', material === undefined ? {} : { material })
  token = first.session_token
  const slots = [...first.isolated_packets].sort((a, b) => a.slot - b.slot)
  const drafts = await Promise.all(slots.map(p => send('draft-' + p.slot, p.prompt)))
  const review = await call('act2', { act1_outputs: drafts })
  const critique = await send('review', review.prompt + '\n\n' + review.verdict_format)
  const next = await call('act3', { act2_critique: critique })
  const revisions = await Promise.all(next.packets.map(p =>
    send((p.is_closure_swap ? 'check-' : 'draft-') + p.slot, p.prompt)))
  const final = await call('synthesize', {
    act1_outputs: drafts, act2_critique: critique, act3_outputs: revisions
  })
  if (revisions.length && final.revision_routing !== 'dispatched') {
    throw new Error('Check the revision assignment before synthesis.')
  }
  const answer = await send('synthesis', final.prompt)
  return { drafts, critique, revisions, answer }
}
```

This in-memory example stops on a failed call, a blank reply or an unresolved host warning. For recovery, save each reply and its assignment in your host as it arrives. FTN’s `compute` field recommends a budget. The host controls actual tool use, permissions and verification. See the [core reference](../CORE.md) and [integration guide](../INTEGRATION.md) for details, primarily in Chinese.
