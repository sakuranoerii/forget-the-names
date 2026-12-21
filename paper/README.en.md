# Paper companion · Scientific exploration and comparative studies

[Project home](../README.en.md) · [中文](README.md) · [Run a new comparison](../eval/README.md#evaluation-guide)

One way to read a scientific discussion is to pick a suggestion you would like to try and trace it back to the question it was meant to answer. Did a later contribution change what you could do with it? This companion provides two worked examples and anonymized ratings from earlier studies.

## Two decisions about what to observe

**[The unseen moon](../examples/tides.en.md).** With tide records alone, the second draft proposed comparing the cost of encoding the records jointly and separately, including the prediction errors. Given the chance to add an instrument, the same draft proposed a test for a circular orbit. The reviewer wondered whether departures from zero might serve as a clock. The [six original responses in Chinese](../examples/tides-record.md) show where the idea changed. The reviewer specified the field at the planet’s center. The final answer left out the explicit reduction to the center. The edited example makes that condition clear.

![In a two-body model, the change in tidal strength vanishes for a circular orbit and varies periodically for an eccentric orbit.](figures/tide.png)

The curves illustrate an idealized model. Rotation can give a surface station a signal of similar amplitude even on a circular orbit. The [figure notes](figures/README.md) give the assumptions and parameters.

**[How many laps between frames?](../examples/ring.en.md)** Three different currents can give exactly the same distribution of movies at one frame per second. Changing the interval between frames can distinguish these models. The proposal to record short bursts came from a later synthesis using the same upstream texts. Both cases are thought experiments. No field observations were made.

## Following a proposal

In a transit spectroscopy problem, a draft proposed using the first pair of transits to predict an interval for the second pair. Two model readings ranked the same final answer first. It still compared the two planets, this time to bound the planetary contribution. A researcher who wanted to make a prediction before the next observing run would need to go back to the draft.

We identified this example retrospectively in study H08. On each of eight questions, three historical FTN configurations and a profile-free collaboration produced four discussions. A direct answer also entered the ranking. Before seeing the final texts, assessors selected a focal draft claim, a secondary idea and a contribution added at review in each discussion. Two model assessments tracked each selection.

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

In H08, 2.3.2 had a slightly worse mean rank than profile-free collaboration. Drafting assignments differed. To correct inconsistent inputs before ranking, several final answers were regenerated, including all eight profile-free ones.

H24 varied one contributor’s material and shared the two companion drafts within a question. Deleting the episode improved mean final rank in the initial comparison. Counting the direction of each reader’s preference gave 13 / 2 / 9 in that round and 5 / 7 / 12 in a follow-up using rewritten drafts, new readers and a two-answer pool. The change cannot be attributed to the passage alone.

The studies used purposefully chosen Chinese-language tasks, model readers and unequal total inference budgets. They leave open when profiles help beyond collaboration alone and what researchers would actually change after a discussion. These development results do not establish performance for release 1.0.0. Study H06 in the [additional comparisons](additional/README.md) used different questions and conditions from the [six-question exercise](../eval/README.md#evaluation-guide).

## Recount and check

Run these commands from the project root. The first uses Python 3.9+ to check five studies across nine tables. The second requires NumPy and SciPy to check the two examples, a count-model comparison and resampling intervals for rank differences. The third uses NumPy and Matplotlib and regenerates the two PDF and PNG figures locally.

```sh
python3 -B paper/verify.py
python3 -B paper/checks/verify_science.py
python3 -B paper/figures/draw_figures.py
```

[Main data](data/README.md) · [Other studies](additional/README.md) · [Reference values](checks/numerical.json) · [Vector figures and captions](figures/README.md)

The commands run locally without a model. The coded data support recounting. The complete set of historical conversations is unavailable here, so the tables alone cannot support rejudging the scientific merits of individual responses or regenerating the model outputs.
