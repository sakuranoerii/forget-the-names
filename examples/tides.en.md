# The unseen moon

[Project home](../README.en.md) · [中文](tides.md) · [Try the question yourself](README.en.md)

> Imagine living on a planet so thickly clouded that you can never see a celestial body from the ground. At widely separated ports, the tides have nearly the same period, but high tide comes at different times. The tidal range also grows and shrinks in a regular pattern. Someone suggests that the planet has a moon. How far can the tide records alone take you toward testing that idea? If you could make one more kind of observation from the ground, what would you choose?

This is a thought experiment. Here’s an edited account of one FTN discussion, with excerpts translated from Chinese. Three AI sessions received the same question and different research profiles. Each wrote a draft without seeing the others’ work. The question supplied no data. All the observations below are proposals.

## Keep the second half of the logbook closed

All three drafts considered two waves with slightly different frequencies. Sometimes they lift the water together. At other times they almost cancel out. The shape and depth of each bay affect when each wave arrives. Use the first half of the logbook to find the rhythms shared across ports and the delays specific to each one. Then write down the forecasts before opening the second half.

What would each author look for first?

> **Draft 1**　I’d look at the moment when the tidal range is smallest. Does the next high tide suddenly shift by nearly half a cycle?

> **Draft 2**　What I most want to know is what’s happening at port B when the tidal range at port A is at its smallest.

> **Draft 3**　I’d synchronize the clocks at all the stations and use the first half of the record to predict the second. I’d even write down which port should see the big tides first.

The first draft noted that if the waves have equal amplitudes, a crest can turn into a trough as the waves pass through cancellation. The second explored how much information the records from different ports might share.

<details>
<summary>What did the second author read? Compare the profile with the draft.</summary>

The profile describes a puzzle. You have a printed table of digits, but you may know very little about how it was generated. Here’s a line from the profile we wrote.

> What is the length $K_A(x)$ of the shortest binary program that will make a universal computer print this finite object $x$ exactly as it is?

That question is our way of putting an idea from [a 1965 paper](https://www.mathnet.ru/eng/ppi68). Here’s a passage from the second draft.

> I’d count the bits needed to record both the parameters and the forecast errors. How much would I save by using two shared frequencies instead of fitting each port separately? Consistent, substantial savings would give me a reason to believe in a common rhythm.

Imagine sending the logbook to a colleague. You can specify the frequencies separately for each port or write down one shared pair. Either way, you have to send the remaining parameters and enough corrections for your colleague to recover the observations to the same precision. Would a longer list of corrections eat up the savings?

Comparing two ways to encode a log is a much narrower task than finding the shortest possible program. The parallel is interesting. This one discussion can’t tell us whether the model would have pursued it without the profile.

</details>

Even if we got every large tide right, how close would we be to discovering a moon? Regular changes in air pressure can move water too. And a single celestial body can produce several periods in a tide record.

## Leave the coast and measure gravity

The authors chose the same additional observation. At widely separated stations on land, measure how the accelerations of two nearby objects in free fall differ as we vary the direction of their separation. A distant body stretches their separation along the axis pointing toward it and squeezes them together in the transverse directions.

A small moon nearby and a massive star far away could produce the same strength of stretching at the planet’s center.

Drafts 1 and 3 both looked for **a difference between opposite sides of the planet**. The near side should experience stronger stretching. Draft 1 proposed extracting that asymmetry from a global map of the gravitational potential. Draft 3 proposed comparing the stretching directly at opposite ends of the axis. The closer the body, the greater the relative difference, giving us a way to estimate distance.

Draft 2 proposed subtracting readings taken at the same station at two different times to cancel the steady contribution from local geology. The author noticed a direction perpendicular to the stretching axis at both times. In that direction, we measure compression on both occasions. If the body is far enough away and the orbit nearly circular, the two values should nearly agree. One eigenvalue of the difference matrix should then be close to zero.

## The reviewer looked for a clock

> Which clock tells us the orbital period?

It’s tempting to count one orbit each time the axis of stretching returns to its original direction. But the ground beneath us is turning too. And an axis has no arrowhead. Turn it halfway around and it looks exactly the same.

The reviewer suggested that even if we couldn’t resolve the difference between opposite sides of the planet, we might still track **changes in the strength of the stretching over time**. Where we measure that stretching matters. Even on a circular orbit, the distance from a surface station to the other body can change as the planet spins. The reviewer focused on the tidal field at the planet’s center.

In an ideal two-body system on a slightly eccentric orbit, the bodies come closest once per orbit. The interval between successive peaks in tidal strength at the planet’s center gives the period.

There was a catch. The reviewer’s method for estimating the relative masses required the absolute strength of the tidal field. The reviewer thought it would fail if we couldn’t separate that signal from the steady background, and asked the author of Draft 2 to work out how much could be recovered from differences alone. We sent the review back to the chat that produced Draft 2.

## Where did the zero go?

> In my first draft I’d asked whether one eigenvalue was zero for a circular orbit. I hadn’t asked where that zero goes when the orbit is slightly eccentric.

The author returned to the direction identified in Draft 2, perpendicular to both axes. This time they allowed the two compressions to differ. However far the axis has turned, the change in compression along that direction tells us exactly how much the tidal strength has changed.

The quantity they’d been checking against zero became a way to measure that change. With enough detail in the waveform, the ideal model even lets us recover the absolute strength the reviewer thought we’d lost.

<details>
<summary>See how to separate changes in strength from rotation</summary>

**An assumption made explicit in this account.** The [revision](tides-record.md) starts with two readings from a single station. To interpret the change in strength in terms of the orbit, we follow the reviewer in using the field at the planet’s center. We assume we can recover it from measurements at several stations. The original synthesis left this step implicit.

Estimate the gravity gradient by measuring the vector difference in acceleration per unit separation along three linearly independent directions. Assume we’ve corrected for ocean and atmospheric loading and crustal deformation, combined the stations’ measurements in a planet-fixed frame, and isolated the common second-order tidal field referred to the planet’s center, up to an unknown constant background $B$.

Let $u$ point from the center to a single distant point mass $m$ at distance $r$, with $|u|=1$. Write $k=Gm/r^3$. The relative acceleration per unit separation is $2k$ along the axis and $-k$ in each transverse direction. Thus

$$
H=B+k(3uu^\top-I).
$$

Use the subscript $0$ for the reference time and let $D=H-H_0$. Then

$$
D+(k-k_0)I=3(kuu^\top-k_0u_0u_0^\top).
$$

The right side vanishes along the common perpendicular to the two axes. In the plane they span, its determinant is $-9kk_0\sin^2\theta$, where $\theta$ is the angle between them. For nonparallel axes the other two eigenvalues have opposite signs. For parallel axes at least two eigenvalues vanish. The middle eigenvalue of the right side, ordered by signed value, is always zero. Hence

$$
q(t)=k(t)-k_0=-\lambda_{\mathrm{mid}}(D).
$$

For an isolated two-body orbit of eccentricity $0<e<1$, the interval between peaks gives the period $P$. With eccentric anomaly $E$, relative semimajor axis $a$, and $C=Gm/a^3$,

$$
q=C(1-e\cos E)^{-3}-k_0,\qquad
\dot E=\frac{2\pi/P}{1-e\cos E}.
$$

The second derivative eliminates the constant offset. Evaluating at the peak and trough gives

$$
\frac{|\ddot q|_{\mathrm{peak}}}{|\ddot q|_{\mathrm{trough}}}
=\left(\frac{1+e}{1-e}\right)^6.
$$

This determines $e$ for an ideal curve. Divide the peak-to-trough difference by $(1-e)^{-3}-(1+e)^{-3}$ to recover $C$. If the planet has mass $M$, Kepler’s third law gives

$$
C\left(\frac{P}{2\pi}\right)^2=\frac{m}{M+m}.
$$

Taking two derivatives of noisy observations is unreliable. In practice we’d fit the full curve with the offset as a free parameter and test the fit on later observations.

</details>

## What we’d do tomorrow

The logbook can test whether ports share a common rhythm. To test the moon hypothesis further, we’d synchronize the inland stations, account for local disturbances, and use an early stretch of data to predict the next peak and the whole curve around it.

Suppose the curve fits the two-body model. If we inferred that the unseen body accounted for 1% of the combined mass, that would support the idea of a small moon. At 99%, it would look as though our planet was orbiting a much more massive body. Those numbers are illustrative. If several bodies contribute appreciably to the signal, we’d need to revisit the single-source assumption.

The closer the orbit comes to a circle, the harder it gets to resolve the finer details of the waveform. We might have a reliable period long before we could put a figure on the mass fraction. In a perfectly circular orbit, a moon could be going around us all the while and this particular clock would stand still.

[Read the six original responses in Chinese](tides-record.md) · [Run a session](README.en.md) · [Check the calculation](../paper/README.en.md) · [Motion on a ring](ring.en.md)
