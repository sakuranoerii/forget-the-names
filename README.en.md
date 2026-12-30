# Forget the Names, Keep the Mind

[中文](README.md) · **English**　|　[From the authors](#from-the-authors) · [One exploration](#one-exploration) · [Ask your AI](#ask-your-ai-about-ftn) · [Get started](#get-started) · [Technical resources](#technical-resources)

**Let AI think like a scientist.**

Sometimes the most creative part of solving a problem is turning a vague idea into a question we can investigate. We want AI to join the discussion while the question is still taking shape, helping us find fresh ideas and frame the question more precisely.

We use accounts of scientists’ research to write [profiles that leave out their names](dsh-cards/README.en.md#from-a-historical-account-to-a-profile). In a Forget the Names (FTN) exploration, several AI agents tackle the same problem independently, each drawing on a different profile. Another agent reads the drafts side by side to see which claims deserve a closer look and where one line of reasoning might help another.

FTN is available as a [DeepSeek Harness plugin](docs/dsh.en.md) and can also be used with agent harnesses such as Codex and Claude Code.

## From the authors

[While the Question Is Still Taking Shape](#while-the-question-is-still-taking-shape) · Shengfan Liu　|　[What Gets Left Out of a Paper](#what-gets-left-out-of-a-paper) · Tianyi Li

### While the Question Is Still Taking Shape

*Shengfan Liu*

We started this project because we want AI to think like a scientist. When we work with AI on an open problem, we hope it will develop a perspective of its own and a sense of which questions are worth pursuing. It might even recognize the next important question before we do.

In our research, we often work through a proof with AI or discuss how to design an experiment that could distinguish between two competing explanations. By the time we start those conversations, we usually know what we want to ask.

We can spend a long time puzzling over a problem before something we’ve known for years suddenly strikes us as relevant. When we mention it to the AI, we find that it knows the same fact and can sometimes take the idea further than we can.

Looking back at the exchange, we notice that the connection we’d struggled to make first appeared in our own question. What might we discover together while the question itself is still taking shape?

Figuring out what to ask can be the hardest and most interesting part of research. Suppose we’re trying to prove a conjecture. At first, we just want to get past a difficult step. But when several approaches break down at the same point, our attention turns to the conjecture itself. We begin to wonder under what conditions it actually holds. The obstacle we’ve been trying to get around may be the very thing worth studying.

We’d like AI to take part in that exploration. Perhaps it finds a counterexample, and in trying to understand it we see how to revise the conjecture. With one additional assumption, the proof goes through. We’ve written the last line, but the discussion isn’t over. Do we need such a strong assumption for the result to hold, or only for this particular proof to work?

An experiment can give us exactly the result we expected and still raise a new question. We might be explaining a curve on a graph to a colleague when they ask to see the curve we subtracted as background. They agree with our conclusion. They just want to know why those little peaks are so evenly spaced.

Moments like these are part of why we love doing research. A question can stay with us long before we have any idea what use the answer might be. Sometimes we read a beautiful proof, turn the page, and find ourselves turning back. We already knew the result, but we’d never imagined that two seemingly unrelated ideas could fit together so naturally.

Two people reading the same book may turn back to different pages. A reader might pause for just a moment over a detail they’ll later spend years trying to understand. What draws us back to a particular page says something about our scientific taste.

In a discussion about an experiment, we’d like AI to ask, unprompted, “Could I see the curve you subtracted?” That led us to wonder how scientists develop their intuition. An experiment our colleague did years ago may still shape the way they read a graph today.

We looked for traces of that influence in scientists’ autobiographies, interviews, letters, and papers. When we know what a scientist eventually discovered, it’s easy to read that insight back into their earlier work. We wanted to know why a particular explanation seemed convincing to them at the time and what later changed their mind. To understand how someone came to see what others had missed, it can be just as revealing to learn why they, too, missed it at first.

We drew on these accounts to write profiles of individual scientists. When we share a profile with AI, we leave out the scientist’s name. What we want to preserve is how that person approached a problem before they knew the answer. We hope that perspective can help AI find a way into a problem that didn’t even exist in the scientist’s day. That’s the idea behind the name *Forget the Names, Keep the Mind*.

Even after a good conversation with one colleague, we often wonder what another would make of the same problem. They might notice a detail we both missed. Or all three of us might agree on what the result means and walk away with three quite different questions on our minds.

In this project, we ask several AI agents to explore the same problem, each drawing on a different profile. Until the first drafts are complete, none of the agents can see how the others are approaching the problem. Only then do we bring the drafts together to see where the arguments challenge or complement one another. An unfinished derivation in one draft might supply the crucial step missing from another.

How far an idea goes often depends on who picks it up next. That’s also why we’re making this project open source.

We invite researchers in every field to try the project on a question they care about. We’d especially like to hear what happens after the conversation ends. You might come away without an answer, yet find yourself running an extra control in the lab the next day because of a single remark. We’d also like to know if a suggestion that sounded perfectly reasonable led you astray.

If this project helps you make sense of a problem that’s puzzled you for a long time, we’ll be delighted. And if you come looking for an answer and leave with a question you can’t stop thinking about, we’ll be just as glad.

### What Gets Left Out of a Paper

*Tianyi Li*

Looking at how serious-research is done today and how it is changing, I believe that outside highly formalized mathematics, [humans in the loop] remain unavoidable. This shows up in three places: (1) injecting and carrying through intuition, ideas, and research logic; (2) smooth, meaningful design and planning of experiments (numerical or real), rather than crude trial (3) organizing and polishing responsibly of high-level publications, at least at the final stage.

On plugins that enhance research with arXiv data: I think arXiv (or other paper platforms') data is already in the model from post-training and has already received enough attention. Emphasizing it again at the plugin level or knowledge-base level may not fill the "missing piece." And if you believe that bringing more attention arXiv's detailed information in through plugins can effectively improve the ideas a LLM produces, many plugins have already been built along this line — just use them or combine them; they do not conflict with our plugin.

As for plugins and agent frameworks for actually doing research job, there are already very many: running experiments, writing anlysis, diravate equations, literature review… These concrete tools for doing the work are not our purpose — as long as we have good ideas in mind, we can form clear, feasible, valuable research logic and let the do-job-AI-tools or our people carry it out. But the premise is there must be [good ideas]; our plugin focuses on humans taking part in discussing and arriving at good intuitions/ideas.

For those recent cases that claim success on legendary mathematical problems, I believe the guidance of human intuition and thought — historically, and during the research — that they rely on is also essential.  

Since ancient times, the world's legendary scientists have shown the ability to navigate intuitively toward unknown specific knowledge while holding only limited specific knowledge. Consider this image: on a complex research landscape, AI creates tens of thousands of sub-agents in the directions or regions guided or circled out by human experts. Each sub-agent follows a different research line — some strange/singular, some mediocre, some human-like, some not (for example, madly doing large-scale numerical fitting, or madly doing a huge number of tiny, fragmented formal verifications whose meaning few people can understand). In the end, this "ensemble" sweeps through and reaches the research goal (some call it "blasting" or "gacha pulls," etc.). Human scientists' research lines, by contrast, are smoother and few in number (they may send their collaborators or students to try, but in the end only a very limited number).

On one hand, the human scientists who are thinking share a more similar structure with the scientists who historically provided intuition, thought, and navigation (the human body, brain, physiology and psychology, everything), which makes it easier to understand, continue, or meaningfully adjust their thinking lines. 

On the other hand, when the object of study really physically exists, only humans have structures that truly interact with reality (limbs, senses, etc.), as well as the mechanisms built on those structures through adaptation and evolution (memory, instinct, desire, consciousness, habit, inclination, character… honestly, I am no expert on these; just take it lightly, try to get my idea).  

Yet another side: when writing papers, human scientists try to present themselves as, or elevate themselves into, an extremely objective narrator, and try to wash away all the mechanisms above; yet when we look at how research results come about, those mechanisms undoubtedly had some effect — they were simply deliberately erased or hidden (I do not know when this tradition began, or what its original motive and main goal were (i guess is the limited scale of paper-printed pubilication and reader's limited attetion)). 

And one more: an LLM's information comes largely from human retellings. Note that a scientist's full result (in his mind, not just those written on the paper) with data includes not only the data themselves, but also how the structures that scientist has feel about, perceive, and respond to the numbers — even including their filtering of the numbers (not meaning cherry-pick, but what a scientist finds "obviously meaningless" will not enter the manuscript). This is different from an instrument dryly handing out data. But in serious scientific texts, much information bearing a human mark — and negative results — is actively washed away, leaving only a few judgments of "what the scientist thinks is worth showing" and the corresponding data. The current physical AI (I'm not very professional on this) seems to be some independent models used to help robots work. They use instrument data more directly, but the physical rules involved are quite focused, and they seem to aim to be able to work in different scenarios under the same physical rules.

Long live humanity — that is one side. On the other side, we can try to simulate and reconstruct everything with human nature that scientists wash out of serious literature . In fact, it is the combined effect of all this that leads him, behind the scenes, to make his scientific judgments — not the "very objective, rational self" he imagines in himself, in order to gain better intuitive inspiration.

## One exploration

In one exploration, we sent our agent just two messages. The first asked it to set up FTN. The second asked it to look through a collection of newly released research notes for a question worth pursuing.

The agents chose [a note about covering the hypercube](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000218-cube-essential-cover-size/README.md). In six dimensions, giving each coordinate a value of −1 or 1 yields 64 vertices. We want every vertex to satisfy at least one linear equation. Every coordinate must appear somewhere, and no equation can be redundant. The note shows that four equations are necessary and sufficient.

One draft pointed out that some equations in the original construction use only two coordinates. **If we stick to four equations, must at least one of them be that simple?**

When a fourth agent compared the three drafts, it spotted a counterexample in one of the other two. Following that line of reasoning led to a construction in which **all four equations use five coordinates each**. Each covers 16 vertices, and together they cover all 64 exactly once.

![Each dot represents a vertex. The first four grids show the 16 vertices covered by each equation. The last grid shows how the four sets fit together without overlap.](examples/figures/cube-cover.svg)

<details>
<summary>See the four equations</summary>

Write the six coordinates as x₁, x₂, x₃, z₁, z₂, z₃ and let S = x₁ + x₂ + x₃.

```text
S + 2z₁ + z₂ = 0
S + 2z₁ − z₂ = 0
S − 2z₁ + z₃ = 0
S − 2z₁ − z₃ = 0
```

Each column fixes the first three coordinates and each row fixes the last three. In any row, the four numbers added to S are a permutation of −3, −1, 1, 3. Exactly one of them cancels S, whatever its value. From one row to the next, only their order changes.

</details>

We had started with a question about how many equations we needed. Now we wanted to know how much freedom we had in choosing them. **In higher dimensions, if we keep the number of equations to a minimum and require each to use at least *k* coordinates, how large can *k* be?** We don’t know the general answer or whether others have already studied this question.

This is our account of how the question arose. To follow an idea as it passes from one draft to the next, see [The unseen moon](examples/tides.en.md) and the [six original replies in Chinese](examples/tides-record.md).

## Ask your AI about FTN

> Read both authors’ forewords at <https://github.com/sakuranoerii/forget-the-names> and use `docs/agent-index.md` to find relevant technical material. Choose a research discussion from the project and walk me through it in a way that suits my background and how I like to learn. Why did the authors build FTN? How did the discussion work, and what changed the way the participants understood the problem?
>
> If you know what I’ve been working on, show me how we could try it on one of my questions. I’d also be interested in an idea I might otherwise overlook. Distinguish what the authors intended, what the record shows, and what you infer. Link to the passages you think I’d enjoy reading for myself.

## Get started

You can start with a paper, a proof you’re stuck on, or a question you can’t quite put into words.

> Please set up <https://github.com/sakuranoerii/forget-the-names> and run an FTN exploration with me. Keep the drafts, review and revisions so we can come back to them.

The reviewer can ask an author to revisit an argument or bring in another perspective to check it. Even if the idea that interests you most never makes it into the final answer, you can ask your agent to retrieve the [original draft](examples/README.en.md#keep-your-records) and explore that idea with you.

One model can take part in all stages using separate sessions. FTN prepares the material for each round. Your agent framework calls the model, keeps sessions separate and saves the replies. [Host guide](docs/hosting.en.md) · [Try it in separate chats](examples/README.en.md#start-a-new-discussion)

## Technical resources

[Agent reference](docs/agent-index.md) · [Design notes](DESIGN.en.md) · [Workflow](docs/SKILL.en.md) · [Integration](docs/hosting.en.md) · [Cases and research records](paper/README.en.md) · [Downloads](https://github.com/sakuranoerii/forget-the-names/releases)

## Authors and acknowledgements

**Co-first authors**　[Shengfan Liu](mailto:liusf21@mails.tsinghua.edu.cn) · [Tianyi Li](mailto:tyli25@stu.pku.edu.cn)　|　[Cite this software](CITATION.cff)

We thank ZQuantum (Beijing) Technology Co., Ltd. for supporting this project.

The code is available under the [MIT License](LICENSE). We reconstructed the first-person profiles from historical accounts. Third-party excerpts retain their own terms. See [credits and license terms](dsh-cards/ATTRIBUTION.md).
