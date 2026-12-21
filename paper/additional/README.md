# Additional comparisons

[Paper companion](../README.en.md) · [中文](../README.md)

These three studies use distinct questions and model assessments. Condition letters apply only within their own study. None of these tables is a human assessment or a measure of scientific discovery. The [six-question exercise](../../eval/README.md#evaluation-guide) is a separate design.

| Table | How to read one row |
|---|---|
| [S08](s08.csv) | One reader’s nominations for a single-perspective question. Multiple nominations were allowed. Match on batch and question together. Exclude the four pilot rows with `pilot=1`. The remaining 16 ballots cover eight questions. |
| [H09](h09.csv) | One reader’s four binary assessments of an initial answer and its follow-up, and a separate nomination of an idea to continue. Nine scenarios, six conditions and two readings. |
| [H06](h06.csv) | One model reading of one final text, with a score from 0 to 3 and an indicator of first choice. Six questions, eight conditions and two readings. |

**S08** compares individual profiles labeled 230, 231 and 232 (2.3.0, 2.3.1 and 2.3.2) with a technical rewrite. Each included question contributes two ballots. A nomination can be shared with other versions.

**H09** compares a question alone (N), a single-session template without a profile (S), an original profile (R), tone edits (T), explicit trade-offs (J) and the two edits together (X). The criteria cover the initial question and action, an additional way to distinguish explanations, a quantitative response to new evidence and the scope of the revision. Across all conditions 427 of 432 judgments were positive. This near-ceiling rubric had little room to distinguish answers.

**H06** compares two material sets and two workflows. A uses the 2.3.2 materials and workflow, D uses the alternative materials and workflow, B combines D’s materials with A’s workflow and C uses the reciprocal combination. Starting from D, H omits the first drafter’s profile, P omits all drafter profiles and U omits both drafter and reviewer profiles. N is a direct answer. Compare D with U to hold the workflow fixed. The highest rating required a well-supported change in the next step. Two readers choosing A on the same three questions produced six votes.

Use `python3 -B paper/verify.py` at the repository root to check the counts in [summary.json](summary.json). The public tables contain coded ratings only.
