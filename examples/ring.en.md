# How many laps between frames?

[Project home](../README.en.md) · [中文](ring.md) · [Try a question of your own](README.en.md)

> A particle moves among four equally spaced grooves on a ring. We have a long recording, but the camera saves only one frame per second. Each frame tells us exactly which groove the particle occupies. All four grooves are occupied equally often. For any pair of grooves, we see as many transitions in one direction as in the other when we compare frames one second apart. The same holds at two and three seconds. Our group concludes that the particle has no sustained tendency to go around the ring. I’m unsure. What else can we learn from this recording? If we can change the sampling schedule just once, what would be worth trying? Take the reported statistics as exact for now. I’d like to know what we could confidently say after the new observation.

This thought experiment comes from a discussion in FTN. The account below also includes an observation plan from a later synthesis that drew on the same drafts, review and revision.

## Two almost identical frames

All three drafts, written separately, took an interest in pairs of frames showing the particle in the same groove a second apart. It might have stayed put, retraced its steps or gone all the way around. The second draft pointed out that three steps clockwise would even count as a vote for one step counterclockwise.

The third draft suggested comparing three- and four-frame sequences with their reversals. These might reveal an arrow of time that pairs of frames miss. But what if even the whole movie looks just as plausible in reverse?

The first draft constructed three models in which the particle jumps at random to a neighboring groove. In one, the long-run average current is zero. In the other two, the particle averages about 1.57 net turns per second, clockwise in one and counterclockwise in the other. **At one frame per second, all three give exactly the same probability distribution for the entire movie.** Another year of filming at this rate would leave us just as uncertain.

<details>
<summary>Why can a quarter-second gap distinguish these three models?</summary>

Choose a starting groove uniformly at random. Clockwise and counterclockwise jumps follow independent Poisson processes with rates $a,b$ per second. Fix $a+b=8$ and let $d=a-b$ take the values $0,2\pi,-2\pi$. Four steps make a turn, so the mean current in turns per second is $d/4$.

Let $L$ be the number of clockwise jumps minus counterclockwise jumps in $h$ seconds. The camera reveals only $L$ modulo four. The Poisson generating function gives

$$
\mathbb E[i^L]=e^{-8h+i d h},\qquad \mathbb E[(-1)^L]=e^{-16h}.
$$

The real part of the first expression gives the probability of ending in the same groove minus that of ending in the opposite groove. The imaginary part gives the difference between the probabilities of ending one groove clockwise and one groove counterclockwise. The second expression gives the difference between the probabilities of an even and an odd number of jumps. Together with normalization, these determine all four probabilities.

At a one-second gap, both expressions agree across all three models. Jumps in successive seconds are independent, so the agreement extends to movies of any length. At a quarter of a second, the imaginary parts are $0,e^{-2},-e^{-2}$, respectively. The difference in direction becomes visible.

</details>

## Do we need to count every crossing?

The reviewer changed one assumption. Suppose the particle can move continuously around the ring and the camera reports a groove number by dividing the circle into four sectors. In an ideal diffusion model, a particle that reaches a boundary can cross it infinitely often in an arbitrarily short time.

The third draft had started by counting crossings and had already raised the problem of infinitely many recrossings. The reviewer proposed unwrapping the ring, comparing the positions at the two ends of an interval and bounding the resulting error. The author of the third draft checked the bound and clarified when it could be used. Repeated trips back and forth across the same boundary make no difference to the net displacement. **Counting each crossing was a requirement of the original argument. There was another way to estimate the current.**

In this continuous model, take the difference between the probabilities of ending one sector clockwise and one sector counterclockwise, then divide by four times the frame interval. For stationary motion, this ratio approaches the mean current if the contribution of displacements larger than one sector width to the mean absolute displacement vanishes faster than the frame interval. Equal occupancy alone gives no such guarantee. An estimate from one long recording also requires that recording to be representative.

## One change to the camera

A later synthesis suggested keeping the same average storage budget of one frame per second. Record bursts of closely spaced frames during randomly chosen one-second intervals and save precise timestamps. Then keep every second frame of each burst, then every fourth frame. This lets us see which signs of direction disappear as the gaps widen **in the very same second of motion**.

A directional imbalance would tell us that the order of the two frames matters at that timescale. To report a current in turns per second, we would still need to account for motion missed between frames and for sampling error. If even the fastest setting shows no imbalance and we have no independent limit on the particle’s speed, there is still room for a whole lap between frames.

[Another example · The unseen moon](tides.en.md) · [Companion materials](../paper/README.en.md)
