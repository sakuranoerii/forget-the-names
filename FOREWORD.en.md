# Forget the Names, Keep the Mind

*A note on the project’s open-source release* · [中文](FOREWORD.md) · [Back to README](README.en.md)

## I. While the Question Is Still Taking Shape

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

---

## II. What Gets Left Out of a Paper

*Tianyi Li*

Looking at how serious research is done today and how it is changing, I believe that outside highly formalized mathematics, humans still have an indispensable place in the loop. I see this in at least three aspects of research. We bring intuitions and ideas to a project and carry a line of reasoning through it. We plan and design experiments, numerical or physical, so that each step informs the next and we can make progress without resorting to crude trial and error. And at least in the final stages, we take responsibility for how the work is organized and presented for publication.

As for plugins that draw on arXiv to support research, my impression is that material from arXiv and other paper repositories already gets considerable attention during model training, including post-training. Giving it still more emphasis in a plugin or a knowledge base may leave the missing piece out of reach. If you find that a closer look at the details of a paper helps a model come up with better ideas, many plugins already take that approach. You can use them alongside ours.

There are also plenty of plugins and agent frameworks for carrying out research tasks, from running experiments and deriving equations to reviewing the literature and writing up analyses. Once we have a good idea, we can work out a clear, feasible plan for research worth doing and ask colleagues or AI tools to help carry it out. The proviso is a big one. **We need a good idea in the first place.** Our plugin focuses on the discussion through which people and AI might arrive at one together.

Even in the recent reports of success on famously difficult mathematical problems, I believe human intuition has provided essential guidance, both through the work of earlier generations and in the course of the investigation itself. Throughout history, great scientists have shown an extraordinary ability to find their way into unfamiliar territory with very little detailed knowledge of what lay ahead.

Picture a complex research landscape. Human experts sketch out a few promising directions or mark off a region to explore. An AI system launches tens of thousands of agents, each following a different path. Some paths are strange, some ordinary, some recognizably human and some distinctly alien. An agent might fit data on an enormous scale or carry out a staggering number of tiny formal checks whose significance few people could explain. Eventually the whole ensemble sweeps through the territory like a swarm of locusts and reaches its goal. Some people liken this to a brute-force search or to drawing cards in a gacha game.

A human scientist follows far fewer paths, usually with more continuity from one step to the next. Even with collaborators or students trying out different ideas, there are only so many paths a group can take.

One thing we share with the scientists whose intuitions still guide us is the way we’re put together. We have much the same bodies and brains, with all the physiology and psychology that go with them. I suspect this helps us understand a line of thought, pick it up where someone left off and make meaningful changes to it.

In my view, only human researchers can engage directly with the physical world in this way, through our bodies and senses. We also draw on mechanisms that have evolved through our encounters with the world. I’m thinking of memory, instinct, desire, consciousness, habits, interests, inclinations, personality and much else. I’m no expert on any of this, so take the list in the spirit in which it’s offered.

Yet when we sit down to write a paper, we do our best to present ourselves as scrupulously objective narrators, perhaps even to become such narrators. In the process, we deliberately wash away much of what helped us reach our judgments. I don’t know when this convention began or what purpose it originally served. Perhaps the limited space on a printed page and the limits of a reader’s attention had something to do with it.

As I see it, the information that reaches a language model comes either through human accounts or as readings from instruments. For the scientist, a set of numbers comes with a sense of what looks odd, what feels familiar and what deserves a closer look. Even the choice of which numbers to publish carries a trace of that judgment. An honest scientist who never cherry-picks results will still leave out observations that seem obviously irrelevant. Much of that human response, along with many negative results, disappears from formal scientific writing. What survives is a small selection of judgments and numbers someone thought worth showing.

Long live humanity! That’s one thought. Here’s another. We could try to reconstruct and simulate the very human things that get washed out of scientific papers. I suspect that the way they work together has more to do with how a scientist actually reaches a judgment than the picture we carry of ourselves as perfectly objective and rational thinkers. Perhaps recovering a little of that process will give our own intuition something to work with.
