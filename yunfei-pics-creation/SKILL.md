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
