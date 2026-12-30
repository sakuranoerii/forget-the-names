# Paper companion · Scientific exploration and comparative studies

[Project home](../README.en.md) · [中文](README.md) · [Run a new comparison](../eval/README.md#evaluation-guide)

[Agent reference](../docs/agent-index.md) · [Evidence index (JSON)](../eval/evidence.json) with reply headings, table paths and filters

| Question | Sources | Scope |
| --- | --- | --- |
| Who proposed what? | [Original tide question and six replies](../examples/tides-record.md) · [Local prompt replay](../examples/README.en.md#replay-the-tide-discussion) | Check wording against each reply. Replay uses the current software. The record omits model IDs and sampling settings. |
| What assumptions support the calculations? | [Tides](../examples/tides.en.md) · [Ring](../examples/ring.en.md) · [Numerical checks](checks/verify_science.py) | Both edited examples are thought experiments. The checks test specific calculations within the stated models. |
| What did earlier readers conclude? | [Main summaries](data/summary.json) · [Additional summaries](additional/summary.json) · [Recount](#recount-and-check) | Nine tables from five studies contain coded judgments. They omit prompts, answers, model IDs and reader comments. |
| How might a new comparison work? | [Six-question protocol](../eval/README.md#evaluation-guide) | The packet awaits new responses and judgments. It contains no scores. |

## Two decisions about what to observe

**[The unseen moon](../examples/tides.en.md).** Draft 2 proposed checking whether an eigenvalue vanished, as expected for a circular orbit. The reviewer proposed timing the orbit from variations in tidal strength and sent a difficulty back to the author. What if a fixed background left only differences between readings? In the revision, the author showed how the very eigenvalue expected to vanish could reveal the change in strength.

The [six original replies in Chinese](../examples/tides-record.md) document the exchange. One physical assumption deserves attention. The reviewer used the tidal field at the planet’s center. The synthesis left the need to reduce station measurements to the center unclear. The edited example makes it explicit.

![In a two-body model, the change in tidal strength vanishes for a circular orbit and varies periodically for an eccentric orbit.](figures/tide.png)

The calculation assumes a single external point mass and a background fixed in the planet’s frame. On a circular equatorial orbit with nonsynchronous rotation and a planet-to-orbit radius ratio of 0.01, an equatorial station can see a peak-to-trough change of about 6% of the central strength. That range resembles the central variation at eccentricity 0.01. The [figure notes](figures/README.md) give the assumptions and parameters.

**[How many laps between frames?](../examples/ring.en.md)** Three different currents can give exactly the same distribution of movies at one frame per second. Changing the interval between frames can distinguish these models. The proposal to record short bursts came from a later synthesis using the same upstream texts. Both cases are thought experiments. No field observations were made.

## Following a proposal

In a transit spectroscopy problem, a draft proposed using the first pair of transits to predict an interval for the second pair. Two model readings ranked the same final answer first. It still compared the two planets, this time to bound the planetary contribution. A researcher who wanted to make a prediction before the next observing run would need to go back to the draft.

We identified this example retrospectively in study H08. The coded tables omit the transit question’s text. On each of eight questions, three historical FTN configurations and a profile-free collaboration produced four discussions. A direct answer also entered the ranking. Before seeing the final texts, assessors selected a focal draft claim, a secondary idea and a contribution added at review in each discussion. Two model assessments tracked each selection.

| What both assessments found in the final text | Focal claim | Secondary idea | Review addition |
|---|---:|---:|---:|
| Key operation and conditions intact or strengthened | 15/32 | 11/32 | 28/32 |
| At least part of the proposal, including the row above | 28/32 | 26/32 | 32/32 |

The 32 discussions reuse the same eight questions. All five secondary proposals that both assessments found absent at the end were also absent from the review texts. Another was explicitly set aside with a reason. Such a decision can itself be progress. Review additions were chosen later, with more information. These counts cannot identify where an omission occurred or which stage was most creative.

[Paired assessments](figures/retention.png) · [Stage-level records](data/h08_tracking.csv) · [Sampling, definitions and calculations](data/README.md)

## What the comparisons tell us

We averaged two masked model rankings within each question, then compared the two conditions. Wins refer to the first condition listed. Version identifiers distinguish study conditions.

| Study | Comparison | Wins / ties / losses |
|---|---|---|
| H08 | Profiled collaboration (2.3.2) vs profile-free collaboration | 4 / 1 / 3 |
| H08 | Profiled collaboration (2.3.2) vs direct answer | 5 / 1 / 2 |
| H24 | Profiled collaboration (2.3.2) vs direct answer | 13 / 0 / 11 |
| H24 | One episode deleted vs the same profile with the episode retained | 14 / 1 / 9 |

In H08, the mean ranks were 3.125 for 2.3.2 and 2.9375 for profile-free collaboration. Lower ranks are better. Win counts record the direction of each difference, while mean ranks also reflect its size. Drafting assignments differed. To align the inputs at review and synthesis, the organizers regenerated 11 final answers before ranking, including all eight profile-free ones.

H24 varied one contributor’s material and shared the two companion drafts within a question. Deleting the episode improved mean final rank in the initial comparison. Counting the direction of each reader’s preference gave 13 / 2 / 9 in that round and 5 / 7 / 12 in a follow-up using rewritten drafts, new readers and a two-answer pool. The change cannot be attributed to the passage alone.

The studies used purposefully chosen Chinese-language tasks, model readers and unequal total inference budgets. They leave open when profiles help beyond collaboration alone and what researchers would actually change after a discussion. These studies did not measure the performance of FTN 1.0.1 or 1.1.0. Study H06 in the [additional comparisons](additional/README.md) used different questions and conditions from the [six-question exercise](../eval/README.md#evaluation-guide).

## Find the source tables

Interpret question numbers and condition labels within each study. The two ranking columns and the two tracking rounds record separate assessments. A shared suffix does not identify the same reader.

| Study | Data and filters |
| --- | --- |
| H08 | Join [ranks](data/h08_ranks.csv) and [tracking](data/h08_tracking.csv) by `question` and `arm`. There are 32 proposals per category. A single reader assessed the separate [rewrite comparison](data/h08_rewrites.csv). |
| H24 | Split [ranks](data/h24_ranks.csv) by `pool` for drafts, redrafts and finals. Of 120 [tracking](data/h24_tracking.csv) rows, 84 have `selected=1`. No claim was selected in the other 36, so they cannot count as losses. The [deletion table](data/h24_deletion.csv) records preferences in both rounds. |
| [S08](additional/s08.csv) | Identify questions by batch and within-batch number. Exclude four pilot ballots. Each of the 16 remaining ballots may nominate several conditions. |
| [H09](additional/h09.csv) | Six conditions and two readings per question. With 427 positive judgments out of 432 across four binary criteria, the rubric barely distinguished answers. |
| [H06](additional/h06.csv) | Eight conditions and two readings per question. The 0–3 score and first-choice nomination are separate fields. |

## Recount and check

Run these commands from the project root. The first uses Python 3.9+ to check five studies across nine tables. The second requires NumPy and SciPy to check the two examples, a count-model comparison and resampling intervals for rank differences. The third uses NumPy and Matplotlib and overwrites the local PDF and PNG files for both figures.

```sh
python3 -B paper/verify.py
python3 -B paper/checks/verify_science.py
python3 -B paper/figures/draw_figures.py
```

[Main data](data/README.md) · [Other studies](additional/README.md) · [Reference values](checks/numerical.json) · [Vector figures and captions](figures/README.md)

The first command compares both summaries and cross-checks the fate of H08 secondary ideas. The second prints numerical values for comparison with the reference. Expect small floating-point differences. All three run locally without a model.
