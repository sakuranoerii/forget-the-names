# Forget the Names, Keep the Mind

[中文](README.md) · **English**　|　[A note from the authors](FOREWORD.en.md) · [写在开源之际](FOREWORD.md)

**Co-first authors**　[Shengfan Liu](mailto:liusf21@mails.tsinghua.edu.cn) · [Tianyi Li](mailto:tyli25@stu.pku.edu.cn)　｜　[Cite this software](CITATION.cff)

**Forget the Names (FTN) is an open-source project exploring how AI might think like a scientist.**

When we work with AI on an unsolved problem, we hope it can develop its own judgment, spot connections we’ve missed between familiar facts, and sometimes see what’s worth investigating before we do.

Two equally accomplished scientists can agree on what a result means and still have very different ideas about what to study next. A scientist’s intuition is shaped in part by the questions that fascinated them, the false starts they made, and the evidence that changed their mind.

We’ve drawn on accounts of these experiences to write research profiles, leaving out the scientists’ names. We hope that seeing the same problem through different scientists’ eyes will help AI find and pursue new lines of inquiry.

[Follow a research discussion](examples/tides.en.md) · [Paper companion](paper/README.en.md) · [Try your own question](examples/README.en.md) · [Connect an agent or application](docs/hosting.en.md)

## How a discussion works

Each drafting session starts with your original question and a different research profile. The model decides independently which details to pursue and which ideas to test. When you read the drafts side by side, a passing observation in one may explain why an argument in another keeps breaking down.

You can start with a tentative conjecture, a derivation you’re stuck on, or a few observations you can’t yet explain. If you’ve already tried a few approaches, it helps to mention which results surprised you.

1. **Explore independently.** By default, FTN selects three of the 65 full profiles based on your question and pairs each one with the original question. Send each prompt to a separate session, or let an agent do this for you. All three can draw on the same background material you provide. Each works out where to start and develops an explanation, a derivation, or an experiment before seeing the other drafts.
2. **Compare the drafts.** A fresh session reviews the question and all three drafts from a fourth perspective selected by FTN. It checks whether seemingly different arguments rest on the same untested assumption and tries to take unfinished ideas a step further.
3. **Revisit and synthesize.** If a counterexample calls a conclusion into question, the original session can revisit its reasoning or a new session can check it independently. The session writing the final answer draws on the drafts and any follow-up work to explain which conclusions hold under which conditions and what evidence might resolve any remaining disagreements.

## Why leave out the names?

A familiar name tends to bring a scientist’s best-known discovery to mind. When we’re unsure how to approach a problem, we’re often more interested in the period before that discovery, when the outcome was still uncertain.

In reading autobiographies, interviews, letters, and papers, we pay particular attention to what made an explanation convincing at the time and how its limits came to light. We leave out the names in the hope that AI can learn from those experiences and still reach a different conclusion when the evidence warrants it.

## Getting started

FTN selects the material and prepares prompts locally at each stage. The model you choose does the reasoning and writing. You can pass the prompts and replies back and forth yourself or let an agent framework manage the sessions. A single model can handle every stage. Choose one that reads Chinese, the language of most profiles and prompts.

### Try it in a chat interface

Download and extract the source code. With Node.js 22 or later, run the following command from the project root. Generating the prompts requires no plugin, local model, or API key.

```sh
node examples/explore.mjs
```

The script loads [The unseen moon](examples/tides.en.md) and lists a working directory and three pairs of files. Send the full contents of `draft-1.prompt.md` to a new chat and save the complete reply in `draft-1.reply.md`. Repeat for the other two drafts, each in a fresh chat.

Once you have all three drafts, run the `--resume` command shown in the terminal and follow the instructions through review and synthesis. A typical discussion takes five model replies, plus one for each revision or independent check. The [walkthrough](examples/README.en.md) covers using your own question, requesting replies in English, and saving the final answer.

### Have an agent run the discussion

An agent with access to tools or a local shell can follow the [instructions for hosting a discussion](SKILL.md). Use the standalone core to integrate FTN into an existing application. For DeepSeek Harness, follow the [illustrated guide](docs/dsh.en.md) to install **Forget the Names** from the project’s plugin index or a local directory.

The source code is enough for a manual run. If you need installable packages, download `forget-the-names-1.0.1.zip` from [GitHub Releases](https://github.com/sakuranoerii/forget-the-names/releases) for both packages or choose an individual `.tgz` file. GitHub’s automatic `Source code` archives omit `dist/`.

| Topic | Documentation |
| --- | --- |
| Running a discussion from an agent | [Original instructions](SKILL.md) · [English reference translation](docs/SKILL.en.md) · [Host guide and JavaScript example](docs/hosting.en.md) |
| Calling FTN from your own program | [Standalone core](CORE.md) · [Integration reference in Chinese](INTEGRATION.md) · [Tool schema](docs/cognition_spark.schema.json) |
| Using DeepSeek Harness | [Illustrated guide](docs/dsh.en.md) · [Plugin setup](dsh-cognition-profile/README.md) |
| Browse the profiles and source cards in Chinese | [65 research profiles](dsh-cognition-profile/lenses/delabeled/) · [Collection guide](dsh-cards/README.md) · [165 source cards](dsh-cards/cards/00_索引.md) |

Check what you can share before sending unpublished research to an external model.

## How useful was the discussion?

After reading the final answer, it’s worth returning to the drafts. Sometimes the most useful idea is a conjecture that didn’t hold up. The counterexample that ruled it out may have revealed exactly which condition to test next.

A model may recognize a scientist from a familiar episode, and several independent drafts can share a blind spot. Even when a discussion leads to a new idea, a single example tells us little about how much the profiles contributed.

In [How many laps between frames?](examples/ring.en.md), three kinds of motion with different currents produce statistically identical movies. The discussion turns from interpreting the recording to choosing when to take the next frame.

The [paper companion](paper/README.en.md) includes numerical checks for the examples and anonymized ratings from earlier studies. The [evaluation guide](eval/README.md#evaluation-guide) offers a way to reflect on your own discussion and a separate set of six questions for comparing direct answers and collaboration with or without profiles.

We welcome examples in Issues that you can share publicly. We’re especially interested in what happened next. Did a suggestion send you back to a step in a proof, change your experimental design, or open up a more interesting question? We’d also like to hear when a plausible suggestion led you astray.

## A note from the authors

Sometimes it takes an entire research project to find the question that opens the paper. A few lines of algebra we later cross out or a passing remark from a colleague can change the course of the work without leaving a trace on the page.

- **[While the Question Is Still Taking Shape](FOREWORD.en.md#i-while-the-question-is-still-taking-shape)** · Shengfan Liu<br>
  Looking back, we sometimes realize that the connection we’d struggled to make was already there in the question we asked AI.
- **[What Gets Left Out of a Paper](FOREWORD.en.md#ii-what-gets-left-out-of-a-paper)** · Tianyi Li<br>
  If AI understood every paper ever written, what might it still miss about the judgments that shaped the research?

## Acknowledgements

We thank ZQuantum (Beijing) Technology Co., Ltd. for supporting this project.

## Sources and license

The code is available under the [MIT License](LICENSE). Third-party material retains its own terms.

We wrote the profiles in the first person, drawing on historical accounts and our own interpretations of the scientists’ methods. Of the 65 full profiles, 47 have a matching source card. To trace an excerpt, find the card in the [index](dsh-cards/cards/00_索引.md) and follow the references under `sources`. These references may cover only part of the profile. Please check the original work before quoting a scientist.

For some passages, the source card gives a location and a checksum in place of the excerpt. The corresponding quotation in the runtime summary is empty. Our accounts of the research and the judgments behind it remain available. See [credits and license terms](dsh-cards/ATTRIBUTION.md) for the editions and excerpts used under open licenses.
