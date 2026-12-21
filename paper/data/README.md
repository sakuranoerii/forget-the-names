# H08 and H24 | Recounting the development studies

These six UTF-8 tables contain coded assessments from two separate studies of earlier workflows. They support a numerical audit of the archived judgments. They omit the prompts, profiles, answers, selected claim texts and reader comments. A reader needs the original records to reassess scientific correctness or the coding of any claim.

With Python 3.9 or later, run the following commands from this directory. The first checks the tables against the saved summary. The second prints a fresh summary. Neither command needs a network connection, a model or an external package.

```sh
python3 -B recount.py --check
python3 -B recount.py
```

The script checks each table for missing and duplicate keys, validates midranks and tracking codes, and reconstructs all 48 original reader preferences in the deletion comparison. A successful check means the computed values agree with `summary.json`.

## Reading the tables

| Table | Rows | Unit |
|---|---:|---|
| `h08_ranks.csv` | 40 | One final answer in a five-answer pool |
| `h08_tracking.csv` | 96 | One selected proposal in a discussion |
| `h08_rewrites.csv` | 24 | One final text in a separate rewrite comparison |
| `h24_ranks.csv` | 384 | One target draft, redraft or final answer |
| `h24_tracking.csv` | 120 | One opportunity to select a distinct proposal |
| `h24_deletion.csv` | 24 | One question scored in both rounds |

The eight questions in H08 were chosen deliberately. Four used selection seed 42. Four used the first seed in 42–81 that exposed a changed profile in a designated role. The three profiled conditions rotated drafting assignments. The profile-free condition used three other drafting sessions. A discrepancy between drafts at review and at synthesis led to 11 final answers being regenerated from the reviewed inputs before ranking, including all eight profile-free finals. The different assignments, final writers and sampling make this a descriptive comparison.

In H24, each of eight target profiles was used on three questions. The target draft varied between conditions. Two companion drafts were shared within a question, and the reviewer profile was fixed. Each condition had its own review and synthesis. The follow-up was exploratory. Profile removal in H08 and deletion of one passage in H24 test different things.

## Reading the ranks

`question` starts at 1 within each study. Join tables only within a study. The `arm` field distinguishes historical versions 2.3.0, 2.3.1 and 2.3.2 from the following comparisons.

- `direct` is a single answer to the question under a length constraint.
- `profile_free` is the H08 collaborative workflow with profile material removed from the 2.3.2 prompts.
- `deletion` removes one designated passage from the H24 target profile and retains the rest.
- `technical` replaces that passage with technical material of equal length.

`rank_1` and `rank_2` are two masked readings of the same answer. Lower ranks are better. Ties receive the mean of the occupied positions. These ranks do not encode novelty nominations. The H24 `pool` field separates five target drafts (`draft`), five independently rewritten target drafts (`redraft`) and six final answers (`final`). Only the final pool contains direct answers. Absolute ranks depend on pool composition.

For A versus B, average the two ranks for each arm within each question. Subtract A's average from B's. Positive values favor A. `mean_rank_advantage` averages these differences across questions. The `wtl` array gives wins, ties and losses for A. The exact two-sided sign test discards ties. H24 uses separate Holm corrections for the two 2.3.1 version contrasts and the two passage interventions. The 2.3.2 comparison with direct answers yielded 13 wins, no ties and 11 losses. Its three blocks cover questions 1–8, 9–16 and 17–24.

## Tracking selected claims

The suffixes in `review_1`, `follow_up_1`, `final_1` and the corresponding fields ending in `_2` denote tracking rounds. They are distinct from rank readers. Both datasets record review, optional follow-up and final text separately.

| Code | Meaning |
| --- | --- |
| F | The key operation and decision conditions survive in full or in an equivalent or stronger form. |
| P | Only part of the claim survives. |
| L | The assessment found no trace of the claim at this stage. |
| R | The text gives a reason to reject or exclude the claim. |
| - | No applicable assessment. This occurs when there is no follow-up or no selected claim. |

The summary counts final ratings. The ordered pair `PF` means partial in the first assessment and full in the second. The four equal-code counts (`both_F`, `both_P`, `both_L`, `both_R`) and `discordant` partition the denominator. The overlapping measure `both_F_or_P` includes FF, FP, PF and PP. A reasoned rejection can improve an answer.

H08 selected a focal and a secondary claim from the drafts and a contribution first identified during review (`review_added`). These categories differ in available evidence and distance from synthesis. Each has 32 observations across four workflows on eight questions. The post hoc join uses `question` and `arm` and requires two final ranks of exactly 1. Among the seven qualifying runs, the **secondary** pairs were three FF, one PP, two LL and one RR. This subset was selected on the outcome.

The separate H08 rewrite experiment held upstream material fixed. One reader ranked the original 2.3.2 answer, a rewrite using the same prompt and a rewrite with an added retention instruction. The `version` column labels these as `original`, `same_prompt` and `retention_prompt`. The three category columns record this reader's codes. These ratings stay separate from the two-round counts.

H24 selected at most one testable claim distinct from the two shared companion drafts. Only `selected=1` rows enter the denominator of 84. The other 36 rows have no selected claim. Their dashes carry no evidence of loss.

## Why the deletion counts differ

All three rows favor deletion when the score is positive. Each counts the same 24 questions.

| Evaluation | Wins | Ties | Losses |
| --- | ---: | ---: | ---: |
| Original six-answer pool, average ranks before taking the sign | 14 | 1 | 9 |
| Same six-answer rankings, take each reader's sign before averaging | 13 | 2 | 9 |
| Follow-up using two newly synthesized answers and new readers | 5 | 7 | 12 |

In `h24_deletion.csv`, `original_1` and `original_2` encode the reader preferences extracted from the original six-answer pool. The `repeat_1` and `repeat_2` fields encode the new pairwise readings. A value of 1 favors deletion, 0 indicates a tie and −1 favors 2.3.2. Averaging signs gives equal weight to opposing preferences regardless of the size of the rank gaps. Across these last two rows, 11 questions switched direction, five retained a nonzero direction and eight tied in at least one round.

The exploratory follow-up reused the companion drafts, used rewritten target drafts and repeated review and synthesis. The answers, readers and comparison pool changed together. Both studies used purposefully chosen questions and reused model contexts across questions. The results describe these archived runs. They cannot establish the causal effect of a profile passage or estimate performance on new questions.
