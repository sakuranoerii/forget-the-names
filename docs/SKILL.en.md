# Forget the Names, Keep the Mind · v1.0.0

[Project home](../README.en.md) · [Original SKILL.md](../SKILL.md) · [Host guide and code](hosting.en.md)

*English reference translation. The agent entry point is the original `SKILL.md` in the repository root. This page is for readers. It does not need to be loaded alongside the original.*

**Name**　`forget-the-names`

**Description**　Use scientific research experiences to explore open questions, develop competing explanations, revisit assumptions and synthesize independent lines of reasoning. This approach suits scientific exploration from multiple perspectives, finding new questions, developing theoretical arguments, and designing experiments.

Use the full workflow when the user explicitly asks for an exploration from multiple perspectives. Answer ordinary factual questions and one-step calculations directly. For a specific research decision, it may be enough to pursue the most promising line of inquiry.

## Starting from the question

Use `cognition_spark`. Pass the original question directly as `brief`, preserving the user’s wording. Supply any accompanying draft, data, or notes to the first round through `material`. If later steps require a check against the originals, provide the relevant material separately within the user’s sharing permissions. By default, use `orthogonal_with_quota` and `visibility: "hidden"`.

If the tool is not registered but you can run local commands, write the same arguments to a UTF-8 JSON file and run `node dsh-cognition-profile/scripts/explore.mjs < request.json` from the directory containing the original `SKILL.md`. Keep the question, seed, and selection settings the same across calls. If you can use neither the tool nor local code, state which materials you actually used.

## Guiding the exploration

1. Call `action: "render"` to get `isolated_packets`. Whenever possible, give each `prompt` its own context, with only the material for that perspective. If only one context is available, draft each response separately and disclose how the session was run. Let the research experiences inform how each author approaches the question. Preserve the judgments unique to each draft.
2. Call `action: "act2"` with the drafts in `act1_outputs` in slot order. Give the returned prompt to an independent reviewer to examine the original question and the drafts. Keep the reviewer’s decision.
3. If revisions are needed, call `action: "act3"` with the full review in `act2_critique`. If the decision or its targets are unclear, check the final line before sending the prompts in `packets`. To verify a claim in an earlier draft, return to the original chat or supply that author’s draft. Start a new chat for an independent check. When specifying recipients explicitly, number the slots in `target_slots` starting at 1. You can skip this step if the discussion has already converged.
4. Call `action: "synthesize"` with `act1_outputs`, `act2_critique`, and any revisions in `act3_outputs` in `packets` order. If you specified `target_slots` on the command line, repeat that setting. Use the returned `prompt` to write the scientific answer. Preserve the reasoning, facts, and conditions that bear on the conclusions.

Within the same DSH plugin process, reuse the original `brief` and the `session_token` returned by the first call in all subsequent steps. For another way into a problem or a second look at a draft, call `action: "assist"` with the relevant `slot` and either `phase: "bottleneck"` or `"review"`. After the discussion, you can retrieve provenance separately by using the same question and settings with `include_receipt: true`. Keep that information out of the individual authors’ contexts.
