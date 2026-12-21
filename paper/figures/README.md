# Figures for Forget the Names

[Paper companion](../README.en.md) · [中文](../README.md) · [Tidal figure (PDF)](tide.pdf) · [Tracking matrix (PDF)](retention.pdf)

The PDFs contain vector artwork and embedded TrueType fonts. Each is 6.8 inches wide. The PNG previews use 300 dpi. Run `python draw_figures.py` to regenerate both formats in this directory. The script reads only `../data/h08_tracking.csv` and needs Python 3, NumPy and Matplotlib. The reference render used NumPy 2.3.5 and Matplotlib 3.10.8. No network access or external font installation is required.

## TIDE

**Caption.** A near-zero test becomes an orbital clock. The second draft proposed a near-zero eigenvalue for a nearly circular orbit. The reviewer asked whether the changing tidal strength at the planet’s center could reveal the period despite an unknown static background. The revised draft showed that negating the middle eigenvalue of the tensor difference recovers the strength change exactly. The noise-free curves assume a single external point mass and use $C=Gm/a^3$, with $s=0$ at apoapsis for $e=0.10$. Even when the external body follows a circular equatorial orbit, a single equatorial station on a nonsynchronously rotating planet can show a peak-to-trough range of $0.06002C$ at $R/a=0.01$, comparable to a center signal at $e=0.01$.

**Alt text.** Tidal strength change divided by $C$ over two orbital periods. The dashed circular curve stays at zero. The solid curve at eccentricity 0.10 peaks at about 0.62 after half an orbit and again after one and a half orbits. The change returns to zero at each full orbit. Notes trace the draft null test, the reviewer’s question about timing and the revision’s exact strength difference.

**Construction.** These are analytical illustrations. The time grid has 1,601 points. The script solves $E-e\sin E=\pi+2\pi t/P$ and plots $q(t)/C=(1-e\cos E)^{-3}-(1+e)^{-3}$. For a circular orbit any reference phase gives zero. An independent calculation of the three eigenvalues from each tensor difference checks the plotted values. The fixed background cancels in the difference. The station counterexample follows from $(1-R/a)^{-3}-(1+R/a)^{-3}$, with $R$ the planet radius and $a$ the relative semimajor axis. The station signal repeats on the synodic period. A matching range does not imply a matching waveform.

## H08 retention

**Caption.** Which selected proposals appear in the final texts of an eight-question development study? Each cell records two model assessments of one preselected claim in the final response, in tracking-round order. Each panel covers the same eight questions across four collaborative workflows. Both rounds had to find the key operation and its conditions intact or equivalently strengthened for full retention (FF). The inclusive count accepts FF, FP, PF and PP. A reasoned exclusion can be valuable. Selection used different information across panels, so the counts cannot isolate stage or profile effects.

**Alt text.** Three grids show paired retention judgments across four workflows and eight repeated questions. Both rounds found full retention in 15 of 32 focal draft claims, 11 of 32 secondary ideas and 28 of 32 review additions. Counting at least partial retention in both rounds gives 28, 26 and 32 of the same respective 32. The remaining focal claims have one LL pair, one RR pair and two PR pairs. The remaining secondary ideas have five LL pairs and one RR pair. L means absent and R means excluded with a reason.

**Data.** The three panels use the 96 rows of [h08_tracking.csv](../data/h08_tracking.csv). Each cell pairs the two final assessments for one question, workflow and type of claim. See the [data guide](../data/README.md) for sampling and rating definitions. A missing claim in the final text may already have been absent from the review.

**Numerical checks.** From the repository root, run `python3 -B paper/checks/verify_science.py` with NumPy and SciPy. The checks cover the tidal identity, recovery of eccentricity, the station effect and the four-groove example. They also compare two models for a count with mean 0.5. With two independent trials of probability 0.25, a positive count has probability 0.4375. A Poisson count of the same mean gives about 0.39347. The mean alone cannot fix the probability of a positive observation. The final two estimates resample the 24 H24 questions in pairs across conditions using 50,000 bootstrap samples. Compare the results with [numerical.json](../checks/numerical.json) allowing for rounding.
