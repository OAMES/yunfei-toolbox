---
name: yunfei-pics-creation
description: Design publication figures for conference papers from real photos, video frames, and research material, then build them as editable PowerPoint (.pptx) objects. Use for paper teasers, method and architecture diagrams, side-by-side comparisons, and multi-panel qualitative results that need a human design discussion before authoring.
---

# Yunfei Pics Creation

Use the user's real material to make a figure readers can understand at its intended paper width. Deliver the requested PowerPoint figure with editable text, diagrams and annotations, and individually replaceable pictures. Start with [design patterns from the two annotated examples](references/design-patterns.md).

## Discuss the design before building

1. Read the figure brief, supplied photos or frames, target PPTX and relevant speaker notes. Identify the figure's message, panel order, intended print width, and evidence for each claim. Use file names, camera views, timestamps or visible actions to identify candidate frames. Ask about missing information only when it affects the scientific meaning or layout.
2. Share a first-pass design in chat, covering every proposed panel and any shared element such as a legend, hero image or bottom evidence strip. For each, give its purpose, specific source frames or an asset gap, layout or reading order, and what the viewer should notice. Show panel roles in a short list or wireframe. Recommend a direction and ask the user to confirm or revise the plan. Bundle consequential decisions in one exchange when possible.
3. Wait for agreement on the panel plan before authoring or modifying PowerPoint, creating or sourcing final icons, or editing source pictures. A single confirmation can cover the full proposal. If a panel's message, evidence, or role changes after agreement, discuss that change before building it. Own the exact fonts, swatches, crops, gutters, line weights, grouping and alignment within the agreed design.

## Give the figure a visual identity

Make these choices as part of the first-pass design. Use the paper's claim, evidence and venue to justify the visual direction.

- Give the strongest evidence the most visual weight. A teaser might lead with the action frame that establishes the contribution. A method figure might lead with the mechanism that explains it. Use alignment, scale and whitespace to guide readers from that focal point to the supporting evidence.
- Set a small type hierarchy for panel headings, evidence labels and quantitative annotations. Use one family, or two with distinct roles. Carry the same spacing and alignment rules across panels. Keep labels close to what they describe. Use borders, numbering and arrows where they explain grouping, order or direction.
- Choose a restrained palette from the subject matter or the paper's existing visual system. Assign each accent a stable meaning across panels and legends. Pair color with direct labels, line styles, markers or position so the distinction survives grayscale printing. Keep contrast strongest where readers must compare evidence.
- For before-and-after or baseline comparisons, match crops, scales and framing where the evidence permits, and label the variable that changed. For a sequence, place the event label or timestamp beside its corresponding frame. Keep measurements, recorded observations and illustrative material visibly distinct.
- At manuscript width, check whether a reader can find the claim and trace it to the evidence. Remove repeated headings, decorative containers and low-value thumbnails that compete with that reading path. Recheck contrast over photographs, annotation sizes and repeated visual encodings on the actual export.

Visual design inspiration comes from [Anthropic's frontend-design skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) and [Yunfei Web Design](https://oames.github.io/yunfei-toolbox/yunfei-web-design/).

## Build the approved figure in PowerPoint

- Use the available presentation workflow that can create or edit native PowerPoint objects and deliver an editable `.pptx`. When the user supplies a target deck, use its canvas and neighboring styles where consistent with the approved design. For new files, choose an aspect ratio suited to the panels and intended paper placement.
- Build headings, labels, quotations, boxes, arrows, routes, highlights, callouts and legends as native text and shapes. Build quantitative charts or tables from verified data in editable form. Connect related elements with native connectors where available. Name objects by panel and role in the Selection Pane when supported. Use editable groups judiciously so a person can move a panel and still reach its constituent objects.
- Insert each real photo, video frame or relevant screenshot as a separate embedded PowerPoint picture. Use shared crop ratios and align the point of comparison across paired frames. Keep crop, framing, resizing and replacement available in PowerPoint. Draw the explanatory overlay separately, with a light keyline when it crosses a busy photo. Preserve source evidence and its provenance. Label illustrative or simulated content when readers could mistake it for a measured result.
- Pick icons that communicate a role at small size, such as camera, language prompt or operator. Prefer a simple icon built from native shapes when practical. PowerPoint Icons and licensed online SVGs can serve as sources. Verify permitted reuse and keep the source and attribution if required, for instance in speaker notes. For icons that need editable paths, use verified PowerPoint conversion to shapes or rebuild them as native shapes. Keep any artwork retained as a picture separately selectable and replaceable, and disclose its path-level editability at handoff if relevant.
- Preserve the component structure through export. A raster reference can guide composition, including the method example's preferred slide. The complete figure, panel labels, arrows, diagrams and data graphics must remain live objects in the delivered file.

## Review and deliver

- Render the actual exported PPTX. Inspect it at full size and at the intended paper width. If the paper width is unavailable, assume a reasonable width for the approved layout, report that assumption and check at that size. Check label hierarchy, crop consistency, arrow direction, thumbnail order, clipping, contrast and legibility. Verify exact quotations, units, counts and data with the supplied material.
- Inspect object editability in the saved deck. Check a representative heading, anchor or connector, annotation and photo crop or replacement. Check that the measured plot is editable if one is present. Use the PowerPoint Selection Pane when available. For a local file, [the PPTX object inventory](scripts/inspect_pptx.py) can flag image-only slides and count editable objects within groups. Run `python3 <skill-dir>/scripts/inspect_pptx.py <figure.pptx>`. Verify the specific objects and visual coverage even when the inventory looks plausible.
- Return the editable `.pptx` or the authorized presentation workflow's verified PPTX download route. If the user requests a manuscript export, also provide the requested format at the agreed width. Mention assets still editable only as picture objects and any material rendering or font limitations.
