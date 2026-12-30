# Research profiles and source cards

[Project home](../README.en.md) · [中文](README.md) · [65 profiles](PROFILES.md) · [165 source cards](SOURCES.md) · [Card IDs](cards/00_索引.md) · [Hosting guide](../docs/hosting.en.md)

To inspect what FTN 1.1.0 prepared for a drafter, read that seat’s `isolated_packets[i].prompt`. To trace a passage, use the researcher’s `pid` to find the profile and source card. The two collections have 47 people in common. A card may cover only part of a profile.

| Question | Files | Lookup |
| --- | --- | --- |
| How does this researcher approach a problem? | [Manifest](../dsh-cognition-profile/lenses/manifest.json) → [five aspects of a profile](PROFILES.md#five-aspects-of-a-research-profile) | Match `lenses[].pid` and resolve `lens_file` relative to `dsh-cognition-profile/` |
| Where does a claim come from? | [Source cards](SOURCES.md) · [Full index](build/index.json) | In `cards/<pid>.md`, `portrait_id` identifies the person and `id` identifies an entry |
| Which entries can the tool select? | [Runtime digest](../dsh-cognition-profile/dsh-cards/build/personas.json) | Find `cards[].pid`, then match `entries[].eid` to the source card’s `id` |
| What else could this seat try? | [Optional guidance](../dsh-cognition-profile/lenses/auxiliary_bank.json) | `banks[pid]`, retrieved by seat via `assist` |

[Historical interpretation](#from-a-historical-account-to-a-profile) · [Evidence](#reading-a-source-card) · [Compilation](#offline-compilation) · [Selection](#runtime-selection) · [Example request](#inspect-the-prompts)

## From a historical account to a profile

On [Norman Ramsey’s source card](cards/sci.ramsey.md#l6-研究经过), find `L6.sci.ramsey.separated_fields`. Three questions help distinguish the evidence from our interpretation.

1. **What made the problem difficult?** The entry’s `basis` points to Daniel Kleppner’s recollection. The `action` field retells the episode. A longer magnet would give the atoms more time in flight, but keeping its field uniform was difficult. Ramsey remembered a trick for resolving a pair of stars. Masking the center of a telescope mirror costs light but preserves the separation between its edges.
2. **What could the spectrometer keep?** The `judgment` field gives our reading. The atoms still accumulate phase between two short bursts of excitation. The design preserves time in flight while shortening the time under drive.
3. **How might we test that interpretation?** In the [profile’s final section](../dsh-cognition-profile/lenses/delabeled/sci.ramsey.md), we imagine switching off the first driving field while leaving the second field and detector settings unchanged. Would the fine fringes survive? This is a proposed check. The passage gives no evidence that Ramsey performed it.

The [five sections](PROFILES.md#five-aspects-of-a-research-profile) combine historical episodes, interpretations and proposed tests in a first-person reconstruction. Consult the original work before quoting a scientist. To see how a model applied a different profile, read the second draft in [The unseen moon](../examples/tides.en.md).

## Reading a source card

Start with `sources`, `materials_note` and `voice_mix` for authorship, coverage and gaps. Read `trigger`, `action` and `judgment` for the situation, the move and the reasoning. Card layers classify entries independently of the five sections of a profile.

| Evidence | Entries | How to check |
| --- | ---: | --- |
| At least one `evidence[].quote` | 1,556 | Check `file`, `lines` and `voice` for location and speaker. See [Shen Kuo](cards/anc.shen-kuo.md) |
| Every excerpt has only a locator and `quote_sha256` | 446 | Check the UTF-8 bytes of the original excerpt field. The checksum cannot recover the passage |
| Bibliographic `basis` only | 132 | Match the link to `sources`. This covers 103 proposed applications of methods and 29 retellings. See [Claude Shannon](cards/sci.shannon.md) |

The 2,134 entries contain 3,921 evidence records, including 2,902 excerpts and 1,019 locators with checksums. A single entry can cite several passages. Line numbers refer to the texts consulted. Full books, interview transcripts and archives are outside this release. The card’s `tier` describes the material available. For reuse terms, see [credits and licenses](ATTRIBUTION.md) and the original work.

## Offline compilation

The [parser](../tools/cardparse.py) reads source cards. The [index builder](../tools/build_index.py) indexes all 2,134 entries. Separately, the [digest builder](../tools/maint.py) reads the cards to produce 854 runtime summaries. The five-section profiles are separate assets. Another utility, [sculpt.py](../tools/sculpt.py), extracts sentences from an existing dossier to create a draft card for review.

- For entries with evidence, `_digest_card` takes up to one L4, two L2, one L3, one L6 and one L1 in that order, stopping at five in total. Within each layer, `_entry_score` adds 0.6 for each matched term signaling a choice, 0.4 times the confidence value and 0.2 for citation support. An excerpt and a valid locator receive the same citation bonus.
- Entries with `basis` and no `evidence` are appended separately. All seven Ramsey entries therefore appear in the digest. The summary’s `text` usually takes the judgment, falling back to the action. Setting `with_action: yes` can combine both.
- The compiler shortens long fields. If the first evidence record has only a locator, `quote` stays empty even when a later record has an excerpt. Check the source card for the complete evidence.

Run `python3 -B tools/verify_assets.py` from the repository root to check the index, digest and profile files for consistency. The check cannot validate a historical interpretation.

## Runtime selection

The [tool](../dsh-cognition-profile/lib/exploration.js) reads the runtime digest and profile assets. In [troupe.js](../dsh-cognition-profile/lib/troupe.js), `loadPool` joins 164 eligible cards and 65 profiles by `pid`, yielding 182 candidates for orthogonal selection.

| `source_layer` | People | Selection with bundled assets | Research material in the prompt |
| --- | ---: | --- | --- |
| `hybrid` | 47 | Automatic or manual | Profile body. Card features can influence selection. No card entries are appended |
| `lens_5d` | 18 | Automatic or manual | Profile body. No corresponding card |
| `card` | 117 | Manual | Up to four opening questions and four selected summaries |

**Automatic selection.** The default `orthogonal_with_quota` mode selects three drafters. The first seat depends on how well candidate features match `brief`. Later seats weigh average distance from previous seats (78%) and fit (22%). Distance uses research operations, terms describing failure conditions, region and domain. With at least two seats and suitable candidates, both `cn` and `west` are represented. The tool uses `seed` to sample among high scorers. It selects a separate reviewer and, if needed, a new checker. All three roles draw from the 65 profiles by default. Attached `material` has no part in these scores.

**Manual selection.** A nonempty `seat_pids` sets the complete ordered list of one to eight distinct drafters. The optional `critic_pid` must differ from every drafter. For named introductions, `mode: "address"` accepts source card IDs in `hosts` and uses the digest. Wigner (`sci.wigner`) is excluded from the orthogonal pool but can be named as an introducer. Address mode has no independent review, revision or assistance stages.

**Entry selection.** When a profile is available, `renderSeatContext` removes the title and usage instructions, preserving the voice note and all five sections. For a card alone, `selectEntries` prioritizes one L2 method and one L4 entry or an entry with `kills` or `fails_when`. It skips duplicates and fills remaining places in rank order. Entries rank by matches to the brief. Ties favor L6 episodes whose text includes the action, then use seeded ordering. The default `hidden` setting omits the excerpt field. With `labeled` or `named`, available excerpts can appear. A distinctive episode can still reveal an identity.

**Optional guidance.** Each bundled profile has two suggestions for exploring a difficulty and one for checking a draft, giving 130 and 65 respectively. Request them with `assist`, `slot` and `phase` set to `bottleneck` or `review`. The drafting prompt omits them. A seat with only a card returns `available: false`.

## Inspect the prompts

From the repository root, pass this JSON on standard input to `node dsh-cognition-profile/scripts/explore.mjs` with Node.js 22 or newer. It generates prompts locally without a model key.

```json
{
  "action": "render",
  "brief": "如何区分信号和仪器误差？",
  "seat_pids": ["sci.ramsey", "sci.bell-burnell", "sci.bohr"],
  "include_receipt": true
}
```

The question asks how to distinguish a signal from instrument error. Check that `receipt.seats[].source_layer` reads `hybrid`, `lens_5d`, `card` in order. The first two prompts contain profiles and the third uses card entries. Remove `seat_pids` to try automatic selection. Keep the identifying receipt with the host. Give each drafter only its own `isolated_packets[i].prompt`. See the [runtime instructions](../docs/SKILL.en.md) for session handling.
