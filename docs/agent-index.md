# FTN · Agent reference

[中文首页](../README.md) · [English home](../README.en.md) · [Document map · JSON](agent-map.json) · [Evidence index · JSON](../eval/evidence.json)

Reference map for FTN 1.1.0. Paths are relative to this file. The [runtime instructions](../SKILL.md) and [request schema](cognition_spark.schema.json) define how to run FTN. This index is for finding material, with no additional steps for research sessions.

## Choose a task

| Request | First source | What to return |
| --- | --- | --- |
| Explain the idea | [Signed forewords](../FOREWORD.en.md) and [design decisions](../DESIGN.en.md) | A specific research decision the reader can inspect. |
| Set up the plugin or core | [Installation paths](#choose-an-integration) | Which interface is available, what was actually tested, and whether the host can call models. |
| Run a new exploration | [Host workflow](../SKILL.md) | The current question’s own drafts, review and result. Past examples, receipts and benchmark answers stay out of the research packets. |
| Verify an integration | [Offline check](#check-a-host-without-a-model) and [interface](../INTEGRATION.md) | A handoff trace and any limitations of the host. |
| Inspect the profiles | [Catalog](../dsh-cards/PROFILES.md) and [selection](../dsh-cards/README.en.md) | Identify the actual profile or source entry and distinguish historical evidence from the authors’ interpretation. |
| Reconstruct a prior discussion | [中文](../examples/README.md#重建潮汐案例的提示) or [English](../examples/README.en.md#replay-the-tide-discussion) | Rebuild prompts from archived replies. Keep the generated prompts distinct from the historical record. |
| Review evidence | [Organizer index](../eval/evidence.json) and [data dictionary](../paper/data/README.md) | Check what was evaluated, what is reproducible and which judgments remain open. |

## Explain the project to a reader

A reader interested in observation might ask what changed after the first drafts. Someone designing an instrument may care more about how an experiment would have to change. Choose a passage with the reader’s background in mind and leave a link to the actual record. A detail outside the reader’s usual interests may be worth pointing out too.

The [second tide draft](../examples/tides-record.md) suggested comparing the cost of encoding several tide logs jointly and separately. The synthesis dropped this suggestion. The same draft also predicted a zero eigenvalue for a circular orbit. The reviewer proposed timing an eccentric orbit from variations in tidal strength and asked how to do so with an unknown background. Only in the revision did the author of Draft 2 connect these ideas by showing how that eigenvalue tracks the change in strength.

| Reader’s question | Primary material | What the material establishes |
| --- | --- | --- |
| What do the authors care about? | [寄语原文](../FOREWORD.md) · [English forewords](../FOREWORD.en.md) | Two signed perspectives, *While the Question Is Still Taking Shape* and *What Gets Left Out of a Paper*. Attribute each view to its author. Label paraphrases and distinguish them from claims about the software. |
| What does an agent receive? | [Source cards](../dsh-cards/README.md) · [Card index](../dsh-cards/SOURCES.md) · [Profiles](../dsh-cards/PROFILES.md) | The default prompt omits the scientist’s name. A recognizable episode may still identify the scientist. The first-person narrative reflects an interpretation of the historical record. |
| Where did a particular idea come from? | [潮汐案例](../examples/tides.md) · [The unseen moon](../examples/tides.en.md) · [Six original responses](../examples/tides-record.md) | Three drafts, a review, a revision and a synthesis. The responses document a particular discussion. Compare a claim with the relevant draft and the conditions added in the analysis. |
| How might an observation change an experiment? | [圆环案例](../examples/ring.md) · [How many laps between frames?](../examples/ring.en.md) | Different motions can give the same observations. The choice of when to observe becomes part of the question. |
| What can we infer about effectiveness? | [研究记录](../paper/README.md) · [Paper companion](../paper/README.en.md) · [Evaluation guide](../eval/README.md) | Earlier comparisons include cases where reviewers preferred collaboration without profiles. Neither an appealing example nor the order of steps identifies a causal profile effect. The six evaluation questions are separate from the earlier comparisons. |

The homepage cube example is a retelling of one run with a checkable six-dimensional construction. The original research note establishes the minimum number of equations. The follow-up question concerns their supports. A claim of novelty or general optimality would need separate evidence. For a trace of all intermediate replies, use the tide example.

## Examine a profile

The [Ramsey source card](../dsh-cards/cards/sci.ramsey.md) and [profile](../dsh-cognition-profile/lenses/delabeled/sci.ramsey.md) illustrate the difference between a documented episode and a present-day interpretation of it. A full profile draws on five aspects of research judgment.

| Aspect | What to look for |
| --- | --- |
| Outlook and first questions | Which features of the problem initially drew attention? |
| Temperament and taste | Which problems or explanations seemed worth pursuing? |
| Changes of mind | What made an earlier view persuasive, and what changed it? |
| Blind spots | When did a familiar intuition fail? |
| Working habits | What did the scientist try when an approach stalled? |

The release has 65 full profiles and 165 source cards. Of the people with a full profile, 47 also have a source card. A card can cover only part of a profile. For quotations, follow the source references and [credits](../dsh-cards/ATTRIBUTION.md).

## Choose an integration

| Task | Files |
| --- | --- |
| Install the DeepSeek Harness plugin | [中文](dsh.md) · [English](dsh.en.md) · [Plugin settings](../dsh-cognition-profile/README.md) |
| Run from an agent host | [SKILL.md](../SKILL.md) · [English reference](SKILL.en.md) · [Host example](hosting.en.md) |
| Connect the core or extend the library | [Core and CLI](../CORE.md) · [Integration](../INTEGRATION.md) · [Input schema](cognition_spark.schema.json) |
| Run the stages in separate chats | [中文](../examples/README.md) · [English](../examples/README.en.md) |
| Find a release and cite it | [Downloads](https://github.com/sakuranoerii/forget-the-names/releases) · [Citation](../CITATION.cff) · [License](../LICENSE) |

## When the question comes with an attachment

In 1.1.0, automatic selection uses the text in `brief`. The first-round authors also see the portion of `material` that was included. For example, with the bundled library and seed `42`, the same brief (`请基于这份材料开展一次群像探索。`) yields the same authors and reviewer whether the attachment contains the [tide question](../examples/tides-record.md#原题) or the [ring question](../examples/ring.md). Moving each question into `brief` gives different selections for these two examples.

Keep the user's own question in `brief`, including any tentative observation or uncertainty they supplied. If they deliberately leave the subject open, a general brief is fine. If they want selection to reflect a question inside an attachment, offer to use their exact passage. A host-written summary can quietly choose a research direction on their behalf.

## Returning to an unfinished idea

For requests to revisit an idea, check the host’s [saved replies](../examples/README.en.md#keep-your-records). A draft, review, revision and final answer can contain different claims. Identify which text you are quoting. If only the final answer survives, any new attempt to develop the idea is a fresh exploration. The selection token cannot recover the original words.

## Check a host without a model

From a source checkout with Node.js 22 or later, run [the synthetic handoff example](../examples/host-check.mjs).

```sh
node examples/host-check.mjs
```

The script checks the public schema and all five actions. It exercises convergence, a targeted return, an independent check and a combined return. An exit code of zero verifies the fixture. It cannot establish that a particular host kept model contexts apart.

## Host responsibilities in the default workflow

FTN selects material and builds prompts locally. The host supplies model calls, session separation, access to tools, and the record of replies. Most profiles and prompts are in Chinese. The same model can serve all stages if it reads Chinese.

1. **`render`** — Preserve the user’s wording in `brief`. Provide approved background in `material`. Route each packet separately. When the host cannot isolate sessions, report what actually ran.
2. **`act2`** — Supply the drafts in seat order to a fresh reviewer. The first-round attachment is not automatically included at later stages. Supply any authorized evidence needed for verification.
3. **`act3`** — Follow the review decision when revision or a new check is called for. To check what an author originally wrote, return to that session or supply that author’s draft. An independent check uses a fresh session.
4. **`synthesize`** — Supply the drafts, review, and any follow-up replies in the expected order. The underlying drafts can contain ideas absent from the synthesis.

For the same module instance, the caller passes the initial `session_token` and original `brief` on subsequent requests. A token records a selection, not a transcript. Each CLI invocation starts afresh. Omit the token and replay the same question, seed and selection settings against unchanged assets. Confirm the sharing scope before sending unpublished material to an external model.

The [input schema](cognition_spark.schema.json) admits no documented profile-density switch. Passing `lens_density: "none"` to the public JavaScript tool does not create a profile-free control. The named `address` route has a different contract from the default workflow.

For field-level checks see [createSparkTool](../dsh-cognition-profile/lib/exploration.js), [selection and prompts](../dsh-cognition-profile/lib/troupe.js), [material handling](../dsh-cognition-profile/lib/material.js) and [compute suggestions](../dsh-cognition-profile/lib/compute.js). A standalone installation can have fewer files than this source checkout.
