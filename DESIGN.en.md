# Design decisions and limitations

[English home](README.en.md) · [中文](DESIGN.md) · [Agent reference](docs/agent-index.md) · [Host guide](docs/hosting.en.md)

These notes describe the public 1.1.0 implementation. For a new exploration, see the [workflow](SKILL.md), its [English translation](docs/SKILL.en.md) and the [tool schema](docs/cognition_spark.schema.json). The tool does not insert these notes or archived discussions into research prompts.

## Two reasons to start a discussion earlier

In [*While the Question Is Still Taking Shape*](README.en.md#while-the-question-is-still-taking-shape), Shengfan Liu looks back at a conversation with AI. The hardest connection to make was already there in the question he had asked. Working out how to frame a vague puzzle can be one of the most creative parts of solving it. He would like AI to take part in that work.

In [*What Gets Left Out of a Paper*](README.en.md#what-gets-left-out-of-a-paper), Tianyi Li asks how people arrive at ideas together. He argues that the way scientists encounter the world, the intuitions they acquire and even the readings they dismiss as irrelevant can shape what they discover. Much of this disappears from the published account. He wants to bring some of it back into conversations with AI so that people can draw inspiration from it too.

FTN draws on accounts of earlier research to start a discussion about a problem today. Keeping the question, drafts and objections lets a reader trace when a judgment changed. The authors give their own accounts in the [forewords](FOREWORD.en.md).

## How the design took shape

These choices address problems encountered in developing FTN. Their individual effects have yet to be established.

| Concern | Choice in 1.1.0 | What remains uncertain |
| --- | --- | --- |
| A famous name may suggest an achievement or a speaking style. | Reconstruct first-person accounts of decisions made before the outcome was known. Omit the name from the default drafting prompt. | Accounts can be retrospective. The editors interpret the evidence, and a model may recognize an episode. |
| A host can turn a puzzle into a familiar exercise before anyone else sees it. | Keep the original wording in `brief` and supply background separately. | Wording still matters. Selection uses the question, so a detail found only in the attachment may never influence the choice of perspectives. |
| Later contributors in a single chat can see the first answer. | Prepare three separately dispatchable prompts by default. Select for relevance and differences between profiles. | The host provides isolation. Separate sessions can still share assumptions and reach similar conclusions. |
| Choosing a winning draft can lose the question that one draft poses and another answers. | A fourth perspective examines shared assumptions and pursues a promising thread. | A reviewer may misread a draft or overlook a worthwhile lead. |
| Pointing out a gap leaves it open. | Ask an author to revisit it or invite a fresh check, then combine the available work. | A returning author may lack the original draft. The synthesis may omit a qualification. |
| Extra context can crowd out the question or reveal the source. | Keep receipts on the host side and offer additional guidance through `assist` on request. | Profiles take up context. Receipts, filenames and source lists can identify the scientist. |

See [how an account becomes a profile](dsh-cards/README.en.md#from-a-historical-account-to-a-profile), [five aspects of a profile](dsh-cards/PROFILES.md#five-aspects-of-a-research-profile) and the [selection code](dsh-cognition-profile/lib/troupe.js). The separate `address` mode names the people requested and does not run this review and revision process.

## What each participant sees

This table describes the prompts the tool prepares by default. Only the host can account for other messages, shared memory, files and search results.

| Stage | Prompt | Automatically included | Host responsibilities |
| --- | --- | --- | --- |
| Draft | `isolated_packets[i].prompt` | Question, individual perspective and material selected for injection | Dispatch separately, check for sampling and record each assignment. The combined `text` reveals the other perspectives. |
| Review | `act2` → `prompt` | Question, reviewer perspective and all drafts in slot order | Supply any authorized source evidence the reviewer needs. Save the whole review, including its decision line. |
| Revision | `act3` → `packets[i].prompt` | Question, author perspective and review | Reopen that author’s session or supply that slot’s draft if the author needs to check what they wrote. |
| Independent check | Packet marked `is_closure_swap` | Question, fresh perspective and review | Open a fresh context and supply the evidence needed. The new checker takes slot N+1 in place of the reviewer. |
| Synthesis | `synthesize` → `prompt` | Question, drafts, review with routing markers removed, and supplied follow-ups | Return follow-ups in dispatch order. Keep the original replies for checking omissions or qualifications. |

A `session_token` lets the same loaded module reuse its selection. It does not store chat history or establish who wrote a draft. The tool can catch missing or empty replies but cannot detect two nonempty replies in the wrong order. The [offline example](examples/host-check.mjs) maps jobs to slots at dispatch time and restores the order after they finish.

## Where can an idea get lost?

A paper may leave out what first drew a scientist’s attention to an observation. By the time we ask AI a question, the wording may already give away the connection we struggled to make. We can lose sight of how an idea arose when we write up an FTN discussion, too.

The [second tide draft](examples/tides-record.md) had two ideas. One required only the tide logs. If different ports shared two frequencies, how much space could we save by recording those frequencies just once? Would the saving survive once we included local parameters and prediction errors? The synthesis dropped this proposal. For someone with access only to old logs, it might be the first test to try.

The other idea found a new use. The author subtracted two gravity gradient measurements to cancel a fixed background. Along a direction perpendicular to the stretching axis at both times, compression should be unchanged for an ideal circular orbit. One eigenvalue of the difference matrix should therefore be zero.

The reviewer had an idea for a clock. In a slightly eccentric orbit, tidal strength rises and falls, with one orbital period between successive peaks. The calculation used absolute tidal strength. Could the clock still work if an unknown background left us with only differences between readings?

When the question came back, the author of Draft 2 asked what became of that zero eigenvalue. A new calculation showed that the middle eigenvalue of the difference matrix gives exactly the change in tidal strength, with the sign reversed. The [edited derivation](examples/tides.en.md) also makes explicit a condition mentioned in the review but left unclear in the synthesis. Measurements from the stations must be referred to the planet’s center.

From the final answer alone, we would hardly guess that both ideas appeared in the same draft. Keeping the replies lets us trace a change of mind and pick up an idea that the discussion left behind.

## Limits of the evidence

- **Domain assumptions.** In the [default prompts](dsh-cognition-profile/lib/troupe.js), `BASE_LEDGER_LOCK_ACT1` and `BASE_LEDGER_LOCK_ACT2` emphasize conservation, dimensions and scales. `renderAct2` asks for two or three more steps. `renderSynthesis` calls for a single line of argument, quantitative tests and boundaries between mechanisms. These requests may fit some physics problems better than proofs or early-stage inquiries.
- **Model and host.** The host chooses models, tools and budget. A seed can reproduce a selection. It cannot guarantee the same replies. Generating the packets alone provides no evidence of separate model calls.
- **Attribution.** A resemblance between a draft and a profile can suggest a hypothesis. Estimating the profile’s contribution calls for comparison with collaboration without profiles under specified tasks, models, resources and review conditions. See [archived comparisons](paper/README.en.md) and [new evaluations](eval/README.md#evaluation-guide).
- **Scope.** Check what may be shared before sending material to an external service. FTN does not automatically write new research experiences into the historical profiles.
