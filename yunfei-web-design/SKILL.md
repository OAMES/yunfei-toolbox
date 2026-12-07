---
name: yunfei-web-design
description: Build interactive science study blogs, research explainers, and study pages inspired by EgoSteer, with an editorial reading flow, explorable figures, and subject-specific experiments.
---

# Yunfei web design

When invoked, build a working science study website using the studies, notes, media, and stack in the brief. A bare invocation can start with an original, clearly labeled educational model such as a pendulum experiment. Make the initial view meaningful before anyone touches a control.

## Give the study a visual identity

Use the [EgoSteer project page](https://egosteer.github.io/#/) as the design reference. Its opening screen pairs a slim white navigation bar and active-section underline with a spacious ivory-to-sand masthead. A large centered sans-serif title leads into a quieter byline and a compact row of outlined resource pills. Its visual rhythm shifts from this formal introduction to wide diagrams, short explanations and dense galleries where there is evidence worth exploring.

Translate that hierarchy to the subject. For one article, lead with its scientific question and byline. For a collection, feature one study with its defining figure and give the other entries titles, topic links and distinct previews. Give every study a stable URL. Use real paper, data and code links where available. Select the palette from the specimen, instrument or figure. Keep chart colors consistent in the article, legends and both themes. Choose one or two type families, keep prose around 60–75 characters wide, and let detailed media extend beyond the text column.

## Turn the reader’s questions into controls

Follow the reference’s progression from overview to method, examples, data and citation. Adapt section names to the story. Place an explanatory sentence beside each figure that tells readers what to look for. Pick several complementary interactions for a full study, with one prominent experiment. Match each control to a question the reader can answer by using it.

| Pattern on EgoSteer | Translation for a science blog |
| --- | --- |
| Task categories, paged clips and a separate gallery | Let readers filter observations by condition. Keep captions with specimens, reset pagination on a filter change and show how many matches remain. |
| One starting scene branching into different outcomes, with replay | Compare trials from a shared baseline. Lock scales and framing, label the one changed variable and offer reset or replay. |
| Timestamped instructions alongside a rollout | Link an event list to a video or trace. Selecting an event seeks to it. Scrubbing updates the highlighted event and its explanation. |
| Dataset breakdown and dedicated viewer | Pair a summary figure with a way to inspect a sample, its units and its provenance. Keep the selected sample consistent across views. |
| Theme switch, section links and copyable BibTeX | Preserve reading position when changing theme, deep-link to evidence, and confirm successful citation copying. |

For example, an article asking what sets a pendulum’s pace could open with two pendulums released together. A length slider changes one pendulum and its period readout. A shared time axis shows their divergence. A small-angle model uses T = 2π√(L/g), with L in metres and g in metres per second squared. Quadrupling length should double the displayed period. Label the trace as simulated and state the small-angle assumption. Use this level of specificity for the chosen topic.

## Build and verify

Keep recorded observations, published findings and simulations distinguishable. Source claims and figures, label axes and units, and keep illustrative values identifiable. Use a still frame or static figure with a caption while heavy media loads. Make time-dependent demonstrations pausable and provide a reduced-motion view showing the same evidence.

Inspect the result at desktop and phone widths. Operate the main experiment at its default and extremes, then reset it. Check a category change from the last page, a timeline jump in both directions, and any other interactions actually included. Verify keyboard focus, touch access, contrast in both themes, working resource destinations and legible figures. Use screenshots to catch crowded controls, awkward title wrapping and captions separated from their evidence.
