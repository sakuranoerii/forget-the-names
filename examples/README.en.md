# Inspect a discussion or start one in separate chats

[Project home](../README.en.md) · [中文](README.md) · [Agent reference](../docs/agent-index.md) · [Evidence index (JSON)](../eval/evidence.json)

| Task | Start here |
| --- | --- |
| Find the first appearance of a claim | [Original tide question and six replies in Chinese](tides-record.md), in order. Three drafts, a review, a revision of Draft 2 and the synthesis. |
| Inspect the prompts at each stage | [Replay the discussion locally](#replay-the-tide-discussion) using the published replies. No model calls. |
| Study the reasoning | [The unseen moon](tides.en.md) explains the reduction to the planet’s center. [How many laps between frames?](ring.en.md) includes a later suggestion about burst sampling. The ring case has no full transcript here. |
| Connect a host or start a new discussion | The [host check](host-check.mjs) uses synthetic replies. In the [manual walkthrough](#1-pick-a-question) you supply the model responses. |

## Replay the tide discussion

Run this from the source root in Bash with Node.js 22 or later. It uses the [index](../eval/evidence.json) to extract the six published replies and the [manual script](explore.mjs) to reconstruct the prompts with the built-in question and selection seed `42`. It prints the new directory.

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const read = path => readFileSync(path, 'utf8')
const { tides } = JSON.parse(read('eval/evidence.json'))
const record = read(tides.path).replaceAll('\r\n', '\n')
const replies = [...record.matchAll(/<summary>(.*?)<\/summary>\n([\s\S]*?)<\/details>/g)]
assert.deepEqual(replies.map(r => r[1]), tides.replies.map(r => r.summary))
const run = (...args) => execFileSync(process.execPath, ['examples/explore.mjs', ...args], { encoding: 'utf8' })
const dir = run().split(/\r?\n/)[0]
assert.equal(read(join(dir, 'question.txt')), record.match(/^> (.+)$/m)[1])
for (const [i, { name }] of tides.replies.entries()) {
  const path = join(dir, name + '.reply.md')
  assert.equal(read(path), '')
  writeFileSync(path, replies[i][2].trim())
  if (i >= 2) run('--resume', basename(dir))
}
console.log(dir)
JS
```

Expect `question.txt` and six pairs of files. **The `.reply.md` files come from the published record. The current software generates the `.prompt.md` files.** The record omits the full set of prompts sent at the time, model IDs, sampling settings and chat histories. Draft 2’s author revised in the original chat. The reconstructed `revision-2.prompt.md` alone lacks that history. Keep the reconstructed profile IDs in the index separate from participant messages.

Compare `draft-2.reply.md` with the last line of `review.reply.md`. Why did only Draft 2 receive a revision prompt? Then read `revision-2.reply.md` alongside `synthesis.reply.md`. Which assumptions does the conclusion still need? The [numerical checks](../paper/README.en.md) show how one station’s measurements could mislead an observer.

## Start a new discussion

You’ll need **Node.js 22 or later**, a text editor, and a model that can read Chinese. You can use one model throughout.

The script runs locally. You send each `.prompt.md` file to the model and save the complete response in the matching `.reply.md` file. A typical run takes five replies, one for each of three drafts, one review, and one final answer. Each revision or independent check adds one reply.

In this walkthrough each author drafts in a separate chat and revisits the work in that same chat. Feel free to include observations, calculations, and earlier attempts in the question. For independent first impressions, check that shared memory, history, or workspace files won’t reveal the other drafts too soon. You can also use one chat, though earlier answers may influence later ones. For a controlled comparison, follow the [evaluation guide](../eval/README.md#evaluation-guide).

## 1. Pick a question

Open a terminal in the project root. Choose one of the following commands. Each starts a new run.

**Use the built-in question, [The unseen moon](tides.en.md)**

```sh
node examples/explore.mjs
```

**Try the ring problem or a question of your own**

For the ring problem, copy just the [opening question](ring.en.md) into `question.txt` and use the file command below. Leave out the worked discussion to see what the model notices on its own. The original discussion used the [Chinese prompt](ring.md). A translation can change which profiles the script selects.

For a short question, pass it directly to the script.

```sh
node examples/explore.mjs "Replace this text with your question and keep the quotes"
```

For a multiline question or one containing `$` signs or quotes, save it as UTF-8 text in `question.txt` in the project root. In Bash you can use the following command instead. It passes the contents as one argument and drops trailing newlines.

```sh
node examples/explore.mjs "$(cat question.txt)"
```

The terminal prints the full path to the working folder, for example `.ftn-runs/run-Ab12Cd/`. It may be hidden in your file browser. Open that path and check `question.txt`. The built-in question is in Chinese even when you follow this English guide.

The script uses seed `42`. To recreate the same drafting prompts, reuse the exact text in the run’s `question.txt`. Even punctuation can change which profiles are selected. The core API defaults to seed `0`. To compare two phrasings with the same authors and reviewer, use `seat_pids` and `critic_pid` as described in the [integration guide](../INTEGRATION.md). The model’s replies can still vary.

## 2. Collect three independent drafts

**Optional English replies.** The following request adds a language instruction to each message you send. Leave the generated files unchanged. Omit the request if you want to send the exact prompts FTN prepared.

> Write your response in English. If the prompt asks for a final decision line, keep that line in the exact format requested, including its Chinese field labels, decision code, and any required slot numbers.

1. Start a fresh chat. Send the full text of `draft-1.prompt.md`. Save the entire response as plain UTF-8 text in `draft-1.reply.md`.
2. Repeat for `draft-2` and `draft-3` in two further chats. Each chat should receive only its own prompt. Keep track of the numbers in case a draft needs another look.
3. When all three replies are saved, copy the resume command from your terminal. Use your own run ID in place of the example below.

```sh
node examples/explore.mjs --resume run-Ab12Cd
```

**Run that same resume command from the project root after each round.** If the terminal keeps listing a file, check that the matching reply is saved and contains text.

## 3. Review, revise if needed, and finish

Give `review.prompt.md` to a fresh chat. It already includes all three drafts. Save the full response in `review.reply.md`. Check the final decision line before resuming. If the reviewer asks only the author of Draft 2 to revisit a point, the last line could look like this.

```text
CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: Check which background terms cancel when subtracting the tensors.
```

The other decisions are `CONVERGED_AT_N_PLUS_1` for immediate synthesis and `CLOSURE_SWAP_REQUIRED` for an independent check. Keep the actual decision, target and reason from your review. Put the decision on its own line at the end, in plain text without backticks. Keep the field labels in Chinese. For revisions, specify the draft numbers or use `回传目标: 全部` to request revisions from all three authors. Resume and follow the filenames printed in the terminal.

| File | Which chat to use |
| --- | --- |
| One or more of `revision-1.prompt.md` through `revision-3.prompt.md` | Return to the original chat with the matching number. Complete only the files the script requests. |
| `revision-4.prompt.md` | Start a fresh chat for an independent check of a calculation or argument. |
| `synthesis.prompt.md` | Start a fresh chat for the final answer. Review can lead straight here. |

If the script can’t read the decision or a revision request doesn’t specify who should respond, it pauses. Ask the reviewer to correct the last line, save the response and resume. If you’ve already generated prompts for the wrong authors, keep the old folder, start again with the same question, and reuse the matching drafts and corrected review after checking their prompts.

**What should the author see again?** The resume command reads the local files. It cannot restore a model’s chat history. The revision prompt includes the review but omits the draft. To check a particular step, use the original chat or, if its history is missing or truncated, send the author’s own draft and any necessary material to a fresh chat along with the prompt. For a fresh attempt at the reasoning, you can send the revision prompt alone. In that case, the author cannot verify what the earlier draft actually said.

The synthesis prompt preserves the reviewer’s reasoning and labels each follow-up by draft number or as an independent check. Save the final answer in `synthesis.reply.md` and resume once more. When the terminal says “Final answer saved,” you’re done. If a particular claim changes what you plan to do next, trace it back through the drafts and review before relying on it.

## Keep your records

The script saves your question, prompts, and replies locally. For a new study, also record the software revision, model and settings, tool access, attachments, chat reuse, and changes to messages such as a request for English. Record anything you cannot verify as unknown. Editing a prompt or changing a reply after the next stage has begun can make later files inconsistent. If you see “Existing prompt differs,” keep your files and start a new run.

Git ignores `.ftn-runs/` by default. Exclude it from any archives you share, and check what you can send to an external model. For automation, see the [host guide](../docs/hosting.en.md).
